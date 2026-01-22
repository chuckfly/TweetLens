import type { Message, AnalyzeTweetMessage, TestAPIMessage } from '../shared/message';
import { getAPIConfig, getPreferences, incrementAPICall, incrementCacheHit, incrementAnalyzed } from '../shared/storage';
import { getCachedAnalysis, cacheAnalysis, clearExpiredCache, clearAllCache, getRecentAnalyses } from './cache-manager';
import { analyzeTweet, testAPIConnection } from './api-client';
import { delay } from '../shared/utils';

const CACHE_CLEANUP_ALARM = 'cache-cleanup';
let activeRequests = 0;

chrome.runtime.onInstalled.addListener(async () => {
  await clearExpiredCache();
  await setupCacheCleanupAlarm();
  console.log('TweetLens 已安装');
});

chrome.runtime.onStartup.addListener(async () => {
  await clearExpiredCache();
  await setupCacheCleanupAlarm();
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === CACHE_CLEANUP_ALARM) {
    const deletedCount = await clearExpiredCache();
    console.log(`自动清理过期缓存: ${deletedCount} 条`);
  }
});

async function setupCacheCleanupAlarm() {
  const existing = await chrome.alarms.get(CACHE_CLEANUP_ALARM);
  if (!existing) {
    chrome.alarms.create(CACHE_CLEANUP_ALARM, {
      periodInMinutes: 24 * 60,
    });
    console.log('缓存自动清理任务已创建: 每 24 小时执行一次');
  }
}

chrome.runtime.onMessage.addListener((message: Message, _sender, sendResponse) => {
  handleMessage(message).then(sendResponse);
  return true;
});

async function handleMessage(message: Message): Promise<unknown> {
  switch (message.action) {
    case 'ANALYZE_TWEET':
      return handleAnalyzeTweet(message);
    case 'TEST_API':
      return handleTestAPI(message);
    case 'GET_PREFERENCES':
      return getPreferences();
    case 'CLEAR_CACHE':
      await clearAllCache();
      return { success: true };
    case 'GET_HISTORY':
      return getRecentAnalyses(50);
    default:
      return { error: '未知消息类型' };
  }
}

async function handleAnalyzeTweet(message: AnalyzeTweetMessage) {
  const { id, text } = message.payload;

  const cached = await getCachedAnalysis(id);
  if (cached) {
    await incrementCacheHit();
    return { tweetId: id, result: cached };
  }

  try {
    activeRequests += 1;
    const config = await getAPIConfig();
    if (!config.apiKey) {
      return { tweetId: id, result: null, error: '请先配置 API Key' };
    }

    const prefs = await getPreferences();
    const maxConcurrentRequests = Number.isFinite(prefs.maxConcurrentRequests)
      ? Math.max(1, Math.min(10, prefs.maxConcurrentRequests))
      : 3;

    if (activeRequests > maxConcurrentRequests) {
      return { tweetId: id, result: null, error: '请求过于频繁，请稍后再试' };
    }

    if (prefs.analyzeDelay > 0) {
      await delay(prefs.analyzeDelay);
    }

    const result = await analyzeTweet(id, text, config, prefs.customPrompt);
    await cacheAnalysis(result);
    await incrementAPICall();
    await incrementAnalyzed();

    return { tweetId: id, result };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '分析失败';
    return { tweetId: id, result: null, error: errorMessage };
  } finally {
    activeRequests = Math.max(0, activeRequests - 1);
  }
}

async function handleTestAPI(message: TestAPIMessage) {
  try {
    const success = await testAPIConnection(message.payload);
    return { success };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : '连接失败';
    return { success: false, error: errorMessage };
  }
}
