/**
 * 消息类型定义
 * 用于 Content Script 和 Background 之间的通信
 */

import type { TweetInfo, AnalysisResult } from './types';

// 消息动作类型
export type MessageAction = 
  | 'ANALYZE_TWEET'      // 分析推文
  | 'ANALYSIS_RESULT'    // 分析结果
  | 'GET_PREFERENCES'    // 获取偏好设置
  | 'PREFERENCES_RESULT' // 偏好设置结果
  | 'UPDATE_PREFERENCES' // 更新偏好设置
  | 'GET_STATS'          // 获取统计
  | 'STATS_RESULT'       // 统计结果
  | 'TEST_API'           // 测试 API
  | 'TEST_API_RESULT'    // API 测试结果
  | 'GET_HISTORY'        // 获取分析历史
  | 'CLEAR_CACHE'        // 清除缓存
  | 'ERROR';             // 错误

export interface AnalyzeTweetMessage {
  action: 'ANALYZE_TWEET';
  payload: TweetInfo;
}

export interface AnalysisResultMessage {
  action: 'ANALYSIS_RESULT';
  payload: {
    tweetId: string;
    result: AnalysisResult | null;
    error?: string;
  };
}

export interface TestAPIMessage {
  action: 'TEST_API';
  payload: {
    baseURL: string;
    apiKey: string;
    model: string;
  };
}

export interface TestAPIResultMessage {
  action: 'TEST_API_RESULT';
  payload: {
    success: boolean;
    error?: string;
  };
}

export interface GetPreferencesMessage {
  action: 'GET_PREFERENCES';
}

export interface ClearCacheMessage {
  action: 'CLEAR_CACHE';
}

export interface GetHistoryMessage {
  action: 'GET_HISTORY';
}

export interface ErrorMessage {
  action: 'ERROR';
  payload: {
    message: string;
    details?: string;
  };
}

export type Message = 
  | AnalyzeTweetMessage 
  | AnalysisResultMessage 
  | TestAPIMessage 
  | TestAPIResultMessage
  | GetPreferencesMessage
  | ClearCacheMessage
  | GetHistoryMessage
  | ErrorMessage;

/**
 * 发送消息到 Background
 */
export function sendToBackground<T>(message: Message): Promise<T> {
  return chrome.runtime.sendMessage(message);
}

/**
 * 发送消息到指定 Tab 的 Content Script
 */
export function sendToContentScript(tabId: number, message: Message): Promise<void> {
  return chrome.tabs.sendMessage(tabId, message);
}
