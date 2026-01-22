import { getPreferences, savePreferences, getStats } from '../shared/storage';

const elements = {
  enableToggle: document.getElementById('enableToggle') as HTMLInputElement,
  statusText: document.getElementById('statusText') as HTMLSpanElement,
  analyzedCount: document.getElementById('analyzedCount') as HTMLSpanElement,
  apiCallCount: document.getElementById('apiCallCount') as HTMLSpanElement,
  openSettings: document.getElementById('openSettings') as HTMLButtonElement,
};

async function init() {
  const prefs = await getPreferences();
  elements.enableToggle.checked = prefs.enabled;
  updateStatusText(prefs.enabled);

  const stats = await getStats();
  elements.analyzedCount.textContent = String(stats.totalAnalyzed);
  elements.apiCallCount.textContent = String(stats.apiCalls);

  elements.enableToggle.addEventListener('change', handleToggle);
  elements.openSettings.addEventListener('click', openSettings);
}

async function handleToggle() {
  const enabled = elements.enableToggle.checked;
  updateStatusText(enabled);

  const prefs = await getPreferences();
  await savePreferences({ ...prefs, enabled });
}

function updateStatusText(enabled: boolean) {
  elements.statusText.textContent = enabled ? '已启用' : '已禁用';
}

function openSettings() {
  chrome.runtime.openOptionsPage();
}

init();
