import type { AnalysisResult } from '../shared/types';
import { TAG_COLORS, DEFAULT_TAG_COLOR, getEntityTagColor, getEvaluationTagColor, TAG_CATEGORIES } from '../shared/constants';

const CONTAINER_CLASS = 'tweetlens-tag-container';
const TAG_CLASS = 'tweetlens-tag';
const MODAL_CLASS = 'tweetlens-modal';

export function filterTagsByCategory(tags: string[], hiddenCategories: string[]): string[] {
  if (hiddenCategories.length === 0) return tags;
  
  const qualityTags = ['反讽', '玩文字游戏', '张冠李戴', '纯编的', '小道消息', '标题党'];
  
  return tags.filter(tag => {
    if (hiddenCategories.includes('quality') && qualityTags.includes(tag)) {
      return false;
    }
    
    const category = TAG_CATEGORIES.find(cat => cat.prefix && tag.startsWith(cat.prefix));
    return !category || !hiddenCategories.includes(category.id);
  });
}

function sortTags(tags: string[]): string[] {
  const evaluationTags: string[] = [];
  const otherTags: string[] = [];
  
  tags.forEach(tag => {
    if (tag.startsWith('评价:')) {
      evaluationTags.push(tag);
    } else {
      otherTags.push(tag);
    }
  });
  
  return [...otherTags, ...evaluationTags];
}

export function renderTags(
  article: Element, 
  result: AnalysisResult, 
  hiddenCategories: string[] = [],
  position: 'top' | 'bottom' = 'bottom'
): void {
  removeExistingTags(article);

  let visibleTags = filterTagsByCategory(result.tags, hiddenCategories);
  if (visibleTags.length === 0) return;

  visibleTags = sortTags(visibleTags);

  const container = document.createElement('div');
  container.className = CONTAINER_CLASS;

  const tagsWrapper = document.createElement('span');
  tagsWrapper.className = 'tweetlens-tags-wrapper';

  visibleTags.forEach((tag) => {
    const tagEl = document.createElement('span');
    tagEl.className = TAG_CLASS;
    tagEl.textContent = formatTagDisplay(tag);

    let colors;
    if (tag.startsWith('实体:')) {
      const entityName = tag.substring(3);
      colors = getEntityTagColor(entityName);
    } else if (tag.startsWith('评价:')) {
      colors = getEvaluationTagColor();
    } else {
      colors = TAG_COLORS[tag] || DEFAULT_TAG_COLOR;
    }
    
    tagEl.style.backgroundColor = colors.bg;
    tagEl.style.color = colors.text;

    tagsWrapper.appendChild(tagEl);
  });

  container.appendChild(tagsWrapper);

  container.title = `点击查看详情 | 置信度: ${Math.round(result.confidence * 100)}%`;
  container.style.cursor = 'pointer';
  container.addEventListener('click', (e) => {
    e.stopPropagation();
    showDetailModal(result);
  });

  insertTagContainer(article, container, position);
}

function showDetailModal(result: AnalysisResult): void {
  removeExistingModals();

  const overlay = document.createElement('div');
  overlay.className = MODAL_CLASS;

  const confidencePercent = Math.round(result.confidence * 100);
  const confidenceColor = confidencePercent >= 80 ? '#17bf63' : 
                          confidencePercent >= 60 ? '#ffad1f' : '#e0245e';

  overlay.innerHTML = `
    <div class="tweetlens-modal-content">
      <div class="tweetlens-modal-header">
        <h3>🔍 分析详情</h3>
        <button class="tweetlens-modal-close" aria-label="关闭">×</button>
      </div>
      <div class="tweetlens-modal-body">
        <div class="tweetlens-modal-section">
          <div class="tweetlens-modal-label">内容类型</div>
          <div class="tweetlens-modal-value">${result.type}</div>
        </div>
        <div class="tweetlens-modal-section">
          <div class="tweetlens-modal-label">标签</div>
          <div class="tweetlens-modal-tags">
            ${result.tags.map(tag => `<span class="tweetlens-modal-tag">${formatTagDisplay(tag)}</span>`).join('')}
          </div>
        </div>
        <div class="tweetlens-modal-section">
          <div class="tweetlens-modal-label">置信度</div>
          <div class="tweetlens-modal-confidence">
            <div class="tweetlens-confidence-bar">
              <div class="tweetlens-confidence-fill" style="width: ${confidencePercent}%; background-color: ${confidenceColor}"></div>
            </div>
            <span class="tweetlens-confidence-text" style="color: ${confidenceColor}">${confidencePercent}%</span>
          </div>
        </div>
        <div class="tweetlens-modal-section">
          <div class="tweetlens-modal-label">分析理由</div>
          <div class="tweetlens-modal-reason">${result.reason || '无'}</div>
        </div>
        <div class="tweetlens-modal-footer">
          <span class="tweetlens-modal-meta">模型: ${result.model} | ${new Date(result.analyzedAt).toLocaleString('zh-CN')}</span>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const closeBtn = overlay.querySelector('.tweetlens-modal-close');
  closeBtn?.addEventListener('click', () => overlay.remove());

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });

  document.addEventListener('keydown', function escHandler(e) {
    if (e.key === 'Escape') {
      overlay.remove();
      document.removeEventListener('keydown', escHandler);
    }
  });
}

function removeExistingModals(): void {
  document.querySelectorAll(`.${MODAL_CLASS}`).forEach(el => el.remove());
}

function insertTagContainer(article: Element, container: HTMLElement, position: 'top' | 'bottom'): void {
  if (position === 'top') {
    const tweetText = article.querySelector('[data-testid="tweetText"]');
    if (tweetText) {
      tweetText.insertAdjacentElement('beforebegin', container);
      return;
    }
    
    const topInsertionPoint = findTopInsertionPoint(article);
    if (topInsertionPoint) {
      topInsertionPoint.insertAdjacentElement('afterend', container);
      return;
    }
    
    const firstChild = article.firstElementChild;
    if (firstChild) {
      firstChild.insertAdjacentElement('afterend', container);
    } else {
      article.appendChild(container);
    }
  } else {
    const bottomInsertionPoint = findBottomInsertionPoint(article);
    if (bottomInsertionPoint) {
      bottomInsertionPoint.insertAdjacentElement('afterend', container);
    } else {
      article.appendChild(container);
    }
  }
}

function findTopInsertionPoint(article: Element): Element | null {
  const userAvatar = article.querySelector('[data-testid="Tweet-User-Avatar"]');
  if (userAvatar) {
    let container: Element = userAvatar;
    while (container.parentElement && container.parentElement !== article) {
      container = container.parentElement;
      const nextSibling = container.nextElementSibling;
      if (nextSibling && (
        nextSibling.querySelector('[data-testid="tweetText"]') ||
        nextSibling.querySelector('[data-testid="User-Name"]')
      )) {
        return container;
      }
    }
    return container;
  }
  
  const userName = article.querySelector('[data-testid="User-Name"]');
  if (userName) {
    let container: Element = userName;
    while (container.parentElement && container.parentElement !== article) {
      const parent = container.parentElement;
      const isDirectChild = parent.parentElement === article;
      if (isDirectChild) return container;
      container = parent;
    }
    return container;
  }
  
  return null;
}

function findBottomInsertionPoint(article: Element): Element | null {
  const selectors = [
    '[data-testid="tweetText"]',
    '[data-testid="card.wrapper"]',
    '[data-testid="tweetPhoto"]',
    '[role="group"]',
  ];

  for (const selector of selectors) {
    const elements = article.querySelectorAll(selector);
    if (elements.length > 0) {
      const lastElement = elements[elements.length - 1];
      
      let container = lastElement;
      while (container.parentElement && container.parentElement !== article) {
        const parent = container.parentElement;
        const isDirectChild = parent.parentElement === article || 
                             parent.parentElement?.getAttribute('data-testid') === 'cellInnerDiv';
        if (isDirectChild) break;
        container = parent;
      }
      
      return container;
    }
  }

  const tweetText = article.querySelector('[data-testid="tweetText"]');
  if (tweetText) {
    let current: Element | null = tweetText;
    let depth = 0;
    while (current && current !== article && depth < 10) {
      const next: Element | null = current.parentElement;
      if (!next || next === article) break;
      
      if (next.querySelector('[role="group"]')) {
        return current;
      }
      current = next;
      depth++;
    }
    
    return tweetText.parentElement?.parentElement || null;
  }

  return null;
}

function formatTagDisplay(tag: string): string {
  const parts = tag.split(':');
  return parts.length > 1 ? parts[1] : tag;
}

export function renderLoading(article: Element, position: 'top' | 'bottom' = 'bottom'): void {
  removeExistingTags(article);

  const container = document.createElement('div');
  container.className = `${CONTAINER_CLASS} tweetlens-loading`;
  container.innerHTML = '<span class="tweetlens-prefix"></span>';

  insertTagContainer(article, container, position);
}

export function renderError(article: Element, _message: string, position: 'top' | 'bottom' = 'bottom', showRetryButton: boolean = true): void {
  removeExistingTags(article);

  const container = document.createElement('div');
  container.className = `${CONTAINER_CLASS} tweetlens-error`;
  
  if (showRetryButton) {
    const retryBtn = document.createElement('button');
    retryBtn.className = 'tweetlens-retry-btn';
    retryBtn.innerHTML = '🔄';
    retryBtn.title = '重新分析';
    retryBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      article.removeAttribute('data-tweetlens-analyzed');
      removeExistingTags(article);
      const event = new CustomEvent('tweetlens:retry', { detail: { article } });
      document.dispatchEvent(event);
    });
    
    container.appendChild(retryBtn);
  }

  insertTagContainer(article, container, position);
}

export function removeExistingTags(article: Element): void {
  const existing = article.querySelectorAll(`.${CONTAINER_CLASS}`);
  existing.forEach((el) => el.remove());
  
  const parent = article.parentElement;
  if (parent) {
    const siblings = parent.querySelectorAll(`.${CONTAINER_CLASS}`);
    siblings.forEach((el) => {
      const prevSibling = el.previousElementSibling;
      if (prevSibling === article) {
        el.remove();
      }
    });
  }
}
