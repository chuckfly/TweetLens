import { startObserving, stopObserving } from './tweet-observer';
import { parseTweet, isTweetAnalyzed, markTweetAnalyzed } from './tweet-parser';
import { renderTags, renderLoading, renderError, removeExistingTags } from './tag-renderer';
import { shouldAnalyzeTweet, delay } from '../shared/utils';
import { DEFAULT_PREFERENCES } from '../shared/constants';
import type { AnalyzeTweetMessage } from '../shared/message';
import type { AnalysisResult, UserPreferences } from '../shared/types';
import './styles.css';

const SPREAD_DELAY_MS = 3000;
const RETRY_DELAY_MS = 5000;
const MAX_RETRIES = 3;

const retryCount = new Map<string, number>();

let isEnabled = true;
let isAutoAnalyzeEnabled = DEFAULT_PREFERENCES.autoAnalyze;
let filterSettings = {
  minTextLength: DEFAULT_PREFERENCES.minTextLength,
  filterShortText: DEFAULT_PREFERENCES.filterShortText,
  hiddenTagCategories: DEFAULT_PREFERENCES.hiddenTagCategories as string[],
  tagPosition: DEFAULT_PREFERENCES.tagPosition as 'top' | 'bottom',
};

async function init() {
  try {
    const prefs = await chrome.runtime.sendMessage({ action: 'GET_PREFERENCES' }) as UserPreferences | null;
    isEnabled = prefs?.enabled ?? true;
    isAutoAnalyzeEnabled = prefs?.autoAnalyze ?? DEFAULT_PREFERENCES.autoAnalyze;
    filterSettings.minTextLength = prefs?.minTextLength ?? DEFAULT_PREFERENCES.minTextLength;
    filterSettings.filterShortText = prefs?.filterShortText ?? DEFAULT_PREFERENCES.filterShortText;
    filterSettings.hiddenTagCategories = prefs?.hiddenTagCategories ?? [];
    filterSettings.tagPosition = prefs?.tagPosition ?? DEFAULT_PREFERENCES.tagPosition;

    if (isEnabled) {
      startObserving(handleNewTweet);
    }

    document.addEventListener('tweetlens:retry', (e: Event) => {
      const customEvent = e as CustomEvent;
      const article = customEvent.detail.article as Element;
      const tweetInfo = parseTweet(article);
      if (tweetInfo) {
        retryCount.delete(tweetInfo.id);
      }
      handleNewTweet(article, 0);
    });

    chrome.storage.onChanged.addListener((changes) => {
      if (changes.preferences?.newValue) {
        const newPrefs = changes.preferences.newValue as UserPreferences;
        const newEnabled = newPrefs.enabled;
        if (newEnabled !== isEnabled) {
          isEnabled = newEnabled;
          if (isEnabled) {
            startObserving(handleNewTweet);
          } else {
            stopObserving();
          }
        }
        isAutoAnalyzeEnabled = newPrefs.autoAnalyze ?? DEFAULT_PREFERENCES.autoAnalyze;
        filterSettings.minTextLength = newPrefs.minTextLength ?? DEFAULT_PREFERENCES.minTextLength;
        filterSettings.filterShortText = newPrefs.filterShortText ?? DEFAULT_PREFERENCES.filterShortText;
        filterSettings.hiddenTagCategories = newPrefs.hiddenTagCategories ?? [];
        filterSettings.tagPosition = newPrefs.tagPosition ?? DEFAULT_PREFERENCES.tagPosition;
      }
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes('Extension context invalidated')) {
      console.warn('TweetLens: 扩展上下文已失效，请刷新页面');
      return;
    }
    console.error('TweetLens 初始化失败:', error);
  }
}

async function handleNewTweet(article: Element, index: number) {
  if (!isEnabled || !isAutoAnalyzeEnabled) return;
  if (isTweetAnalyzed(article)) return;

  const tweetInfo = parseTweet(article);
  if (!tweetInfo) return;

  markTweetAnalyzed(article);

  if (!shouldAnalyzeTweet(tweetInfo.text, filterSettings.minTextLength, filterSettings.filterShortText)) {
    removeExistingTags(article);
    return;
  }

  renderLoading(article, filterSettings.tagPosition);

  const baseDelay = Math.min(index * 100, SPREAD_DELAY_MS);
  await delay(baseDelay);

  try {
    const message: AnalyzeTweetMessage = {
      action: 'ANALYZE_TWEET',
      payload: tweetInfo,
    };

    const response = await chrome.runtime.sendMessage(message) as {
      tweetId: string;
      result: AnalysisResult | null;
      error?: string;
    };

    if (response.error) {
      const currentRetries = retryCount.get(tweetInfo.id) || 0;
      
      if (currentRetries < MAX_RETRIES) {
        retryCount.set(tweetInfo.id, currentRetries + 1);
        renderLoading(article, filterSettings.tagPosition);
        
        await delay(RETRY_DELAY_MS);
        article.removeAttribute('data-tweetlens-analyzed');
        handleNewTweet(article, index);
      } else {
        retryCount.delete(tweetInfo.id);
        renderError(article, response.error, filterSettings.tagPosition, true);
      }
      return;
    }

    if (response.result) {
      retryCount.delete(tweetInfo.id);
      renderTags(article, response.result, filterSettings.hiddenTagCategories, filterSettings.tagPosition);
    }
  } catch (error) {
    console.error('TweetLens 分析失败:', error);
    
    if (error instanceof Error && error.message.includes('Extension context invalidated')) {
      removeExistingTags(article);
      return;
    }
    
    const currentRetries = retryCount.get(tweetInfo.id) || 0;
    
    if (currentRetries < MAX_RETRIES) {
      retryCount.set(tweetInfo.id, currentRetries + 1);
      renderLoading(article, filterSettings.tagPosition);
      
      await delay(RETRY_DELAY_MS);
      article.removeAttribute('data-tweetlens-analyzed');
      handleNewTweet(article, index);
    } else {
      retryCount.delete(tweetInfo.id);
      renderError(article, '分析请求失败', filterSettings.tagPosition, true);
    }
  }
}

init();
