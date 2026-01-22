/**
 * TweetLens 常量定义
 */

// 默认 API 配置
export const DEFAULT_API_CONFIG = {
  baseURL: 'https://generativelanguage.googleapis.com/v1beta',
  apiKey: '',
  model: 'gemini-2.5-flash',
};

// 默认用户偏好
export const DEFAULT_PREFERENCES = {
  enabled: true,
  autoAnalyze: true,
  analyzeDelay: 500,
  maxConcurrentRequests: 3,
  minTextLength: 15,
  filterShortText: true,
  hiddenTagCategories: [] as string[],
  tagPosition: 'bottom' as 'top' | 'bottom',
};

// 标签类别定义
export const TAG_CATEGORIES = [
  { id: 'spectrum', name: '政治光谱', prefix: '政治:' },
  { id: 'stance', name: '立场倾向', prefix: '立场:' },
  { id: 'quality', name: '信息质量', prefix: '' },
  { id: 'rhetoric', name: '套路手法', prefix: '套路:' },
  { id: 'source', name: '特殊来源', prefix: '来源:' },
  { id: 'risk', name: '风险标签', prefix: '风险:' },
  { id: 'entity', name: '实体标签', prefix: '实体:' },
];

// 默认统计数据
export const DEFAULT_STATS = {
  totalAnalyzed: 0,
  apiCalls: 0,
  cacheHits: 0,
};

// 可选模型列表（支持 Google 官方和 Antigravity Tools）
export const AVAILABLE_MODELS = [
  { value: 'gemini-3-flash', label: 'Gemini 3 Flash (最新)' },
  { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
  { value: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
  { value: 'gemini-2.5-flash-thinking', label: 'Gemini 2.5 Flash (Thinking)' },
  { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
  { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
  { value: 'gpt-4o-mini', label: 'GPT-4o Mini (OpenAI)' },
  { value: 'gpt-4o', label: 'GPT-4o (OpenAI)' },
];

// 标签颜色映射
export const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  // 政治光谱
  '政治:左派': { bg: '#dbeafe', text: '#1e40af' },
  '政治:右派': { bg: '#fee2e2', text: '#991b1b' },
  '政治:极左': { bg: '#bfdbfe', text: '#1e3a8a' },
  '政治:极右': { bg: '#fecaca', text: '#7f1d1d' },
  
  // 立场倾向
  '立场:反美': { bg: '#fef3c7', text: '#92400e' },
  '立场:反华': { bg: '#fef3c7', text: '#92400e' },
  '立场:反俄': { bg: '#fef3c7', text: '#92400e' },
  '立场:川粉': { bg: '#fee2e2', text: '#991b1b' },
  '立场:川黑': { bg: '#dbeafe', text: '#1e40af' },
  
  // 信息质量
  '反讽': { bg: '#e5e7eb', text: '#374151' },
  '玩文字游戏': { bg: '#fef9c3', text: '#854d0e' },
  '张冠李戴': { bg: '#fef9c3', text: '#854d0e' },
  '纯编的': { bg: '#fecaca', text: '#991b1b' },
  '小道消息': { bg: '#fef9c3', text: '#854d0e' },
  '标题党': { bg: '#fef9c3', text: '#854d0e' },
  
  // 套路手法
  '套路:打感情牌': { bg: '#f3e8ff', text: '#6b21a8' },
  '套路:搬专家': { bg: '#e5e7eb', text: '#374151' },
  '套路:阴谋论': { bg: '#f3e8ff', text: '#6b21a8' },
  '套路:饥饿营销': { bg: '#ffedd5', text: '#c2410c' },
  '套路:大家都这样': { bg: '#e5e7eb', text: '#374151' },
  '套路:画大饼': { bg: '#f3e8ff', text: '#6b21a8' },
  '套路:吓唬人': { bg: '#fecaca', text: '#991b1b' },
  
  // 特殊来源
  '来源:听床师': { bg: '#ede9fe', text: '#5b21b6' },
  '来源:轮媒': { bg: '#ede9fe', text: '#5b21b6' },
  '来源:官媒腔': { bg: '#ede9fe', text: '#5b21b6' },
  '来源:营销号': { bg: '#ede9fe', text: '#5b21b6' },
  
  // 风险标签
  '风险:割韭菜': { bg: '#fecaca', text: '#991b1b' },
  '风险:毒鸡汤': { bg: '#ffedd5', text: '#c2410c' },
  '风险:拉仇恨': { bg: '#fecaca', text: '#991b1b' },
  '风险:带节奏': { bg: '#ffedd5', text: '#c2410c' },
};

export function getEntityTagColor(entityName: string): { bg: string; text: string } {
  const categoryColors: Record<string, { bg: string; text: string }> = {
    '人物': { bg: '#fef3c7', text: '#92400e' },
    '组织': { bg: '#dbeafe', text: '#1e40af' },
    '事件': { bg: '#fecaca', text: '#991b1b' },
    '概念': { bg: '#e0e7ff', text: '#3730a3' },
    '议题': { bg: '#f3e8ff', text: '#6b21a8' },
  };

  const politicalFigures = ['拜登', '马斯克', '普京', '泽连斯基', '习近平', '哈里斯'];
  const techCompanies = ['OpenAI', 'ChatGPT', 'GPT-4', '苹果', '谷歌', '微软', '特斯拉', 'Meta'];
  const events = ['美国大选', '乌克兰战争', '达沃斯', '诺贝尔奖', '世界杯', '奥运会'];
  const concepts = ['人工智能', '比特币', '以太坊', '区块链', '元宇宙', '自动驾驶', 'AGI'];
  
  if (politicalFigures.some(name => entityName.includes(name))) {
    return categoryColors['人物'];
  } else if (techCompanies.some(name => entityName.includes(name))) {
    return categoryColors['组织'];
  } else if (events.some(name => entityName.includes(name))) {
    return categoryColors['事件'];
  } else if (concepts.some(name => entityName.includes(name))) {
    return categoryColors['概念'];
  }
  
  return DEFAULT_TAG_COLOR;
}

export function getEvaluationTagColor(): { bg: string; text: string } {
  return { bg: '#fef3c7', text: '#92400e' };
}

// 默认标签颜色
export const DEFAULT_TAG_COLOR = { bg: '#f3f4f6', text: '#374151' };

export const CACHE_EXPIRY_HOURS = 12;

export const MAX_RETRIES = 2;

// 推文选择器
export const TWEET_SELECTORS = {
  article: 'article[data-testid="tweet"]',
  tweetText: '[data-testid="tweetText"]',
  userLink: 'a[role="link"][href*="/status/"]',
};
