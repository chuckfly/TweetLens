import { TWEET_SELECTORS } from '../shared/constants';

type TweetCallback = (article: Element, index: number) => void;

let observer: MutationObserver | null = null;
let callback: TweetCallback | null = null;

function getTweetsInViewportOrder(): Element[] {
  const allTweets = Array.from(document.querySelectorAll(TWEET_SELECTORS.article));
  
  return allTweets.sort((a, b) => {
    const rectA = a.getBoundingClientRect();
    const rectB = b.getBoundingClientRect();
    return rectA.top - rectB.top;
  });
}

export function startObserving(onNewTweet: TweetCallback): void {
  callback = onNewTweet;

  const existingTweets = getTweetsInViewportOrder();
  existingTweets.forEach((tweet, index) => onNewTweet(tweet, index));

  observer = new MutationObserver((mutations) => {
    const newTweets: Element[] = [];
    
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node instanceof Element) {
          if (node.matches(TWEET_SELECTORS.article)) {
            newTweets.push(node);
          }
          
          const nestedTweets = node.querySelectorAll(TWEET_SELECTORS.article);
          nestedTweets.forEach((tweet) => newTweets.push(tweet));
        }
      }
    }

    if (newTweets.length > 0) {
      const sortedTweets = newTweets.sort((a, b) => {
        const rectA = a.getBoundingClientRect();
        const rectB = b.getBoundingClientRect();
        return rectA.top - rectB.top;
      });

      const allExistingTweets = getTweetsInViewportOrder();
      sortedTweets.forEach((tweet) => {
        const globalIndex = allExistingTweets.indexOf(tweet);
        callback?.(tweet, globalIndex >= 0 ? globalIndex : 0);
      });
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

export function stopObserving(): void {
  observer?.disconnect();
  observer = null;
  callback = null;
}
