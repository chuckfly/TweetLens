/**
 * Chrome Storage 封装
 */

import type { APIConfig, UserPreferences, AnalysisStats, StorageData } from './types';
import { DEFAULT_API_CONFIG, DEFAULT_PREFERENCES, DEFAULT_STATS } from './constants';

// 存储键名
const STORAGE_KEYS = {
  API_CONFIG: 'apiConfig',
  PREFERENCES: 'preferences',
  STATS: 'stats',
};

/**
 * 获取 API 配置
 */
export async function getAPIConfig(): Promise<APIConfig> {
  const result = await chrome.storage.sync.get(STORAGE_KEYS.API_CONFIG);
  return result[STORAGE_KEYS.API_CONFIG] || DEFAULT_API_CONFIG;
}

/**
 * 保存 API 配置
 */
export async function saveAPIConfig(config: APIConfig): Promise<void> {
  await chrome.storage.sync.set({ [STORAGE_KEYS.API_CONFIG]: config });
}

/**
 * 获取用户偏好设置
 */
export async function getPreferences(): Promise<UserPreferences> {
  const result = await chrome.storage.sync.get(STORAGE_KEYS.PREFERENCES);
  return result[STORAGE_KEYS.PREFERENCES] || DEFAULT_PREFERENCES;
}

/**
 * 保存用户偏好设置
 */
export async function savePreferences(preferences: UserPreferences): Promise<void> {
  await chrome.storage.sync.set({ [STORAGE_KEYS.PREFERENCES]: preferences });
}

/**
 * 获取统计数据
 */
export async function getStats(): Promise<AnalysisStats> {
  const result = await chrome.storage.local.get(STORAGE_KEYS.STATS);
  return result[STORAGE_KEYS.STATS] || DEFAULT_STATS;
}

/**
 * 更新统计数据
 */
export async function updateStats(updates: Partial<AnalysisStats>): Promise<AnalysisStats> {
  const current = await getStats();
  const updated = { ...current, ...updates };
  await chrome.storage.local.set({ [STORAGE_KEYS.STATS]: updated });
  return updated;
}

/**
 * 增加 API 调用计数
 */
export async function incrementAPICall(): Promise<void> {
  const stats = await getStats();
  await updateStats({ apiCalls: stats.apiCalls + 1 });
}

/**
 * 增加缓存命中计数
 */
export async function incrementCacheHit(): Promise<void> {
  const stats = await getStats();
  await updateStats({ cacheHits: stats.cacheHits + 1 });
}

/**
 * 增加已分析推文计数
 */
export async function incrementAnalyzed(): Promise<void> {
  const stats = await getStats();
  await updateStats({ totalAnalyzed: stats.totalAnalyzed + 1 });
}

/**
 * 获取所有存储数据
 */
export async function getAllStorageData(): Promise<StorageData> {
  const [apiConfig, preferences, stats] = await Promise.all([
    getAPIConfig(),
    getPreferences(),
    getStats(),
  ]);
  return { apiConfig, preferences, stats };
}

/**
 * 重置所有统计数据
 */
export async function resetStats(): Promise<void> {
  await chrome.storage.local.set({ [STORAGE_KEYS.STATS]: DEFAULT_STATS });
}
