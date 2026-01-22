import { getAPIConfig, saveAPIConfig, getPreferences, savePreferences, getStats } from '../shared/storage';
import { DEFAULT_API_CONFIG, DEFAULT_PREFERENCES } from '../shared/constants';
import { ANALYSIS_PROMPT } from '../shared/prompt';
import type { TestAPIMessage } from '../shared/message';

const elements = {
  baseURL: document.getElementById('baseURL') as HTMLInputElement,
  apiKey: document.getElementById('apiKey') as HTMLInputElement,
  model: document.getElementById('model') as HTMLSelectElement,
  customModelGroup: document.getElementById('customModelGroup') as HTMLDivElement,
  customModel: document.getElementById('customModel') as HTMLInputElement,
  toggleKey: document.getElementById('toggleKey') as HTMLButtonElement,
  testConnection: document.getElementById('testConnection') as HTMLButtonElement,
  testResult: document.getElementById('testResult') as HTMLSpanElement,
  enabled: document.getElementById('enabled') as HTMLInputElement,
  autoAnalyze: document.getElementById('autoAnalyze') as HTMLInputElement,
  analyzeDelay: document.getElementById('analyzeDelay') as HTMLInputElement,
  maxConcurrentRequests: document.getElementById('maxConcurrentRequests') as HTMLInputElement,
  filterShortText: document.getElementById('filterShortText') as HTMLInputElement,
  minTextLength: document.getElementById('minTextLength') as HTMLInputElement,
  tagPosition: document.getElementById('tagPosition') as HTMLSelectElement,
  tagCategoryFilters: document.getElementById('tagCategoryFilters') as HTMLDivElement,
  customPrompt: document.getElementById('customPrompt') as HTMLTextAreaElement,
  resetPrompt: document.getElementById('resetPrompt') as HTMLButtonElement,
  viewDefaultPrompt: document.getElementById('viewDefaultPrompt') as HTMLButtonElement,
  cacheCount: document.getElementById('cacheCount') as HTMLSpanElement,
  apiCalls: document.getElementById('apiCalls') as HTMLSpanElement,
  cacheHits: document.getElementById('cacheHits') as HTMLSpanElement,
  clearCache: document.getElementById('clearCache') as HTMLButtonElement,
  toggleHistory: document.getElementById('toggleHistory') as HTMLButtonElement,
  historySection: document.getElementById('historySection') as HTMLDivElement,
  historyList: document.getElementById('historyList') as HTMLDivElement,
  saveBtn: document.getElementById('saveBtn') as HTMLButtonElement,
  saveResult: document.getElementById('saveResult') as HTMLSpanElement,
};

let autoSaveTimer: number | null = null;

async function init() {
  const apiConfig = await getAPIConfig();
  elements.baseURL.value = apiConfig.baseURL || DEFAULT_API_CONFIG.baseURL;
  elements.apiKey.value = apiConfig.apiKey;
  
  const savedModel = apiConfig.model || DEFAULT_API_CONFIG.model;
  const modelExists = Array.from(elements.model.options).some(opt => opt.value === savedModel);
  
  if (modelExists) {
    elements.model.value = savedModel;
  } else {
    elements.model.value = 'custom';
    elements.customModel.value = savedModel;
    elements.customModelGroup.style.display = 'block';
  }

  const prefs = await getPreferences();
  elements.enabled.checked = prefs.enabled ?? DEFAULT_PREFERENCES.enabled;
  elements.autoAnalyze.checked = prefs.autoAnalyze ?? DEFAULT_PREFERENCES.autoAnalyze;
  elements.analyzeDelay.value = String(prefs.analyzeDelay ?? DEFAULT_PREFERENCES.analyzeDelay);
  elements.maxConcurrentRequests.value = String(prefs.maxConcurrentRequests ?? DEFAULT_PREFERENCES.maxConcurrentRequests);
  elements.filterShortText.checked = prefs.filterShortText ?? DEFAULT_PREFERENCES.filterShortText;
  elements.minTextLength.value = String(prefs.minTextLength ?? DEFAULT_PREFERENCES.minTextLength);
  elements.tagPosition.value = prefs.tagPosition ?? DEFAULT_PREFERENCES.tagPosition;
  elements.customPrompt.value = prefs.customPrompt || '';
  
  const hiddenCategories = prefs.hiddenTagCategories ?? [];
  elements.tagCategoryFilters.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    const input = checkbox as HTMLInputElement;
    input.checked = hiddenCategories.includes(input.value);
  });

  await loadStats();

  elements.model.addEventListener('change', handleModelChange);
  elements.toggleKey.addEventListener('click', toggleKeyVisibility);
  elements.testConnection.addEventListener('click', testConnection);
  elements.clearCache.addEventListener('click', clearCache);
  elements.toggleHistory.addEventListener('click', toggleHistory);
  elements.resetPrompt.addEventListener('click', resetPrompt);
  elements.viewDefaultPrompt.addEventListener('click', viewDefaultPrompt);
  elements.saveBtn.addEventListener('click', saveSettings);

  setupAutoSave();
}

function handleModelChange() {
  if (elements.model.value === 'custom') {
    elements.customModelGroup.style.display = 'block';
    elements.customModel.focus();
  } else {
    elements.customModelGroup.style.display = 'none';
  }
}

function getSelectedModel(): string {
  if (elements.model.value === 'custom') {
    return elements.customModel.value.trim() || DEFAULT_API_CONFIG.model;
  }
  return elements.model.value;
}

function toggleKeyVisibility() {
  const type = elements.apiKey.type === 'password' ? 'text' : 'password';
  elements.apiKey.type = type;
  elements.toggleKey.textContent = type === 'password' ? '👁️' : '🙈';
}

async function testConnection() {
  elements.testResult.textContent = '测试中...';
  elements.testResult.className = 'test-result';

  const message: TestAPIMessage = {
    action: 'TEST_API',
    payload: {
      baseURL: elements.baseURL.value || DEFAULT_API_CONFIG.baseURL,
      apiKey: elements.apiKey.value,
      model: getSelectedModel(),
    },
  };

  try {
    const response = await chrome.runtime.sendMessage(message) as { success: boolean; error?: string };
    if (response.success) {
      elements.testResult.textContent = '✅ 连接成功';
      elements.testResult.className = 'test-result success';
    } else {
      elements.testResult.textContent = `❌ ${response.error || '连接失败'}`;
      elements.testResult.className = 'test-result error';
    }
  } catch (error) {
    elements.testResult.textContent = '❌ 请求失败';
    elements.testResult.className = 'test-result error';
  }
}

async function loadStats() {
  const stats = await getStats();
  elements.apiCalls.textContent = String(stats.apiCalls);
  elements.cacheHits.textContent = String(stats.cacheHits);
  elements.cacheCount.textContent = String(stats.totalAnalyzed);
}

async function clearCache() {
  await chrome.runtime.sendMessage({ action: 'CLEAR_CACHE' });
  await loadStats();
  elements.historySection.style.display = 'none';
  elements.historyList.innerHTML = '';
  showToast('缓存已清除', 'success');
}

async function toggleHistory() {
  const isVisible = elements.historySection.style.display !== 'none';
  
  if (isVisible) {
    elements.historySection.style.display = 'none';
    elements.toggleHistory.textContent = '查看历史';
  } else {
    elements.toggleHistory.textContent = '加载中...';
    try {
      const history = await chrome.runtime.sendMessage({ action: 'GET_HISTORY' }) as Array<{
        tweetId: string;
        type: string;
        tags: string[];
        confidence: number;
        reason: string;
        analyzedAt: number;
        model: string;
      }>;
      
      renderHistory(history);
      elements.historySection.style.display = 'block';
      elements.toggleHistory.textContent = '隐藏历史';
    } catch {
      elements.toggleHistory.textContent = '查看历史';
    }
  }
}

function renderHistory(history: Array<{
  tweetId: string;
  type: string;
  tags: string[];
  confidence: number;
  reason: string;
  analyzedAt: number;
  model: string;
}>) {
  if (history.length === 0) {
    elements.historyList.innerHTML = '<p class="empty-history">暂无分析记录</p>';
    return;
  }
  
  elements.historyList.innerHTML = history.map(item => `
    <div class="history-item">
      <div class="history-header">
        <span class="history-type">${item.type}</span>
        <span class="history-time">${new Date(item.analyzedAt).toLocaleString('zh-CN')}</span>
      </div>
      <div class="history-tags">
        ${item.tags.map(tag => `<span class="history-tag">${tag.includes(':') ? tag.split(':')[1] : tag}</span>`).join('')}
      </div>
      <div class="history-reason">${item.reason || '无分析理由'}</div>
      <div class="history-meta">
        <a href="https://x.com/i/status/${item.tweetId}" target="_blank" class="history-link">查看推文</a>
        <span>置信度: ${Math.round(item.confidence * 100)}%</span>
      </div>
    </div>
  `).join('');
}

function resetPrompt() {
  elements.customPrompt.value = '';
  autoSave();
}

function viewDefaultPrompt() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
  `;
  
  const content = document.createElement('div');
  content.style.cssText = `
    background: white;
    border-radius: 12px;
    padding: 24px;
    max-width: 800px;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  `;
  
  content.innerHTML = `
    <h2 style="margin-bottom: 16px;">默认提示词</h2>
    <pre style="background: #f5f8fa; padding: 16px; border-radius: 8px; overflow-x: auto; white-space: pre-wrap; font-size: 13px; line-height: 1.5;">${ANALYSIS_PROMPT}</pre>
    <button id="closeModal" style="margin-top: 16px; padding: 10px 20px; background: #1da1f2; color: white; border: none; border-radius: 20px; cursor: pointer;">关闭</button>
  `;
  
  modal.appendChild(content);
  document.body.appendChild(modal);
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
  
  content.querySelector('#closeModal')?.addEventListener('click', () => {
    document.body.removeChild(modal);
  });
}

function showToast(message: string, type: 'success' | 'error' = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    if (document.body.contains(toast)) {
      document.body.removeChild(toast);
    }
  }, 3000);
}

function setupAutoSave() {
  const autoSaveInputs = [
    elements.baseURL,
    elements.apiKey,
    elements.customModel,
    elements.enabled,
    elements.autoAnalyze,
    elements.analyzeDelay,
    elements.maxConcurrentRequests,
    elements.filterShortText,
    elements.minTextLength,
    elements.customPrompt,
  ];

  const autoSaveSelects = [
    elements.model,
    elements.tagPosition,
  ];

  autoSaveInputs.forEach((input) => {
    input.addEventListener('input', autoSave);
    input.addEventListener('change', autoSave);
  });

  autoSaveSelects.forEach((select) => {
    select.addEventListener('change', autoSave);
  });

  elements.tagCategoryFilters.addEventListener('change', autoSave);
}

function autoSave() {
  if (autoSaveTimer !== null) {
    clearTimeout(autoSaveTimer);
  }

  autoSaveTimer = window.setTimeout(() => {
    saveSettings();
    autoSaveTimer = null;
  }, 1000);
}

async function saveSettings() {
  try {
    await saveAPIConfig({
      baseURL: elements.baseURL.value || DEFAULT_API_CONFIG.baseURL,
      apiKey: elements.apiKey.value,
      model: getSelectedModel(),
    });

    const hiddenTagCategories: string[] = [];
    elements.tagCategoryFilters.querySelectorAll('input[type="checkbox"]:checked').forEach((checkbox) => {
      hiddenTagCategories.push((checkbox as HTMLInputElement).value);
    });

    await savePreferences({
      enabled: elements.enabled.checked,
      autoAnalyze: elements.autoAnalyze.checked,
      analyzeDelay: parseInt(elements.analyzeDelay.value, 10) || DEFAULT_PREFERENCES.analyzeDelay,
      maxConcurrentRequests: parseInt(elements.maxConcurrentRequests.value, 10) || DEFAULT_PREFERENCES.maxConcurrentRequests,
      filterShortText: elements.filterShortText.checked,
      minTextLength: parseInt(elements.minTextLength.value, 10) || DEFAULT_PREFERENCES.minTextLength,
      tagPosition: elements.tagPosition.value as 'top' | 'bottom',
      hiddenTagCategories,
      customPrompt: elements.customPrompt.value.trim() || undefined,
    });

    showToast('保存成功', 'success');
  } catch (error) {
    showToast('保存失败', 'error');
  }
}

init();
