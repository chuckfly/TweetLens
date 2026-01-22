import { DEFAULT_PREFERENCES } from './constants';

export function shouldAnalyzeTweet(
  text: string, 
  minLength: number = DEFAULT_PREFERENCES.minTextLength,
  filterEnabled: boolean = DEFAULT_PREFERENCES.filterShortText
): boolean {
  if (!filterEnabled) return true;
  
  const trimmed = text.trim();
  
  if (trimmed.length < minLength) {
    return false;
  }
  
  const emojiRegex = /\p{Emoji}/gu;
  const emojiMatches = trimmed.match(emojiRegex) || [];
  const emojiCount = emojiMatches.length;
  
  if (emojiCount > 0 && emojiCount / trimmed.length > 0.5) {
    return false;
  }
  
  if (/^(@\w+\s*)+$/.test(trimmed)) {
    return false;
  }
  
  if (/^https?:\/\/\S+$/.test(trimmed)) {
    return false;
  }
  
  return true;
}

export function getFilterReason(
  text: string,
  minLength: number = DEFAULT_PREFERENCES.minTextLength
): string | null {
  const trimmed = text.trim();
  
  if (trimmed.length < minLength) {
    return '内容过短';
  }
  
  const emojiRegex = /\p{Emoji}/gu;
  const emojiMatches = trimmed.match(emojiRegex) || [];
  const emojiCount = emojiMatches.length;
  
  if (emojiCount > 0 && emojiCount / trimmed.length > 0.5) {
    return '纯表情内容';
  }
  
  if (/^(@\w+\s*)+$/.test(trimmed)) {
    return '纯提及内容';
  }
  
  if (/^https?:\/\/\S+$/.test(trimmed)) {
    return '纯链接内容';
  }
  
  return null;
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function getRandomDelay(maxMs: number): number {
  return Math.floor(Math.random() * maxMs);
}
