/**
 * TweetLens 类型定义
 */

// 内容类型枚举
export type ContentType = '观点' | '信息' | '情绪' | '营销' | '互动' | '求助';

// 推文信息
export interface TweetInfo {
  id: string;              // 推文唯一 ID
  text: string;            // 推文文本内容
  author: string;          // 作者用户名
  timestamp: number;       // 检测时间戳
  url: string;             // 推文链接
}

// 分析结果
export interface AnalysisResult {
  tweetId: string;
  type: ContentType;       // 内容类型
  tags: string[];          // 标签列表
  confidence: number;      // 置信度 0-1
  reason: string;          // 判断依据
  analyzedAt: number;      // 分析时间戳
  model: string;           // 使用的模型
}

// API 配置
export interface APIConfig {
  baseURL: string;
  apiKey: string;
  model: string;
}

// 用户偏好设置
export interface UserPreferences {
  enabled: boolean;        // 全局开关
  autoAnalyze: boolean;    // 自动分析
  analyzeDelay: number;    // 分析延迟（ms）
  maxConcurrentRequests: number; // 并发请求上限
  minTextLength: number;   // 最小文本长度（字符数）
  filterShortText: boolean; // 是否过滤短内容
  hiddenTagCategories: string[]; // 隐藏的标签类别
  customPrompt?: string;   // 自定义提示词
  tagPosition: 'top' | 'bottom'; // 标签位置：上方或下方
}

// 存储的完整设置
export interface StorageData {
  apiConfig: APIConfig;
  preferences: UserPreferences;
  stats: AnalysisStats;
}

// 统计数据
export interface AnalysisStats {
  totalAnalyzed: number;   // 总分析数
  apiCalls: number;        // API 调用次数
  cacheHits: number;       // 缓存命中次数
}

// Gemini API 响应格式
export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

// LLM 分析返回的 JSON 格式
export interface LLMAnalysisResponse {
  type: ContentType;
  tags: string[];
  confidence: number;
  reason: string;
}
