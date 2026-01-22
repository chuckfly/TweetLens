import { TWEET_SELECTORS } from '../shared/constants';
import type { TweetInfo } from '../shared/types';

export function parseTweet(article: Element): TweetInfo | null {
  const tweetTextEl = article.querySelector(TWEET_SELECTORS.tweetText);
  if (!tweetTextEl) return null;

  const text = tweetTextEl.textContent?.trim() || '';
  if (!text) return null;

  const tweetId = extractTweetId(article);
  if (!tweetId) return null;

  const author = extractAuthor(article);

  return {
    id: tweetId,
    text,
    author,
    timestamp: Date.now(),
    url: `https://x.com/i/status/${tweetId}`,
  };
}

function extractTweetId(article: Element): string | null {
  const timeEl = article.querySelector('time');
  const link = timeEl?.closest('a');
  if (link) {
    const href = link.getAttribute('href') || '';
    const match = href.match(/\/status\/(\d+)/);
    if (match) return match[1];
  }

  const allLinks = article.querySelectorAll('a[href*="/status/"]');
  for (const link of allLinks) {
    const href = link.getAttribute('href') || '';
    const match = href.match(/\/status\/(\d+)/);
    if (match) return match[1];
  }

  return null;
}

function extractAuthor(article: Element): string {
  const userLink = article.querySelector('a[href^="/"][role="link"]');
  if (userLink) {
    const href = userLink.getAttribute('href') || '';
    const match = href.match(/^\/([^/?]+)/);
    if (match && !['home', 'explore', 'notifications', 'messages', 'i'].includes(match[1])) {
      return match[1];
    }
  }
  return 'unknown';
}

export function isTweetAnalyzed(article: Element): boolean {
  return article.hasAttribute('data-tweetlens-analyzed');
}

export function markTweetAnalyzed(article: Element): void {
  article.setAttribute('data-tweetlens-analyzed', 'true');
}

export function getTweetArticles(): Element[] {
  return Array.from(document.querySelectorAll(TWEET_SELECTORS.article));
}
