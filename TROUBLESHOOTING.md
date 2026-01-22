# TweetLens 故障排查指南

## 常见问题

### 1. 无法加载扩展程序

#### 错误：无法加载样式表

**症状**：
```
未能成功加载扩展程序
错误：无法加载 "src/content/styles.css"
```

**原因**：manifest.json 中 CSS 路径配置问题

**解决**：✅ 已修复
- CSS 现在通过 TypeScript import 引入
- 重新构建后问题已解决

**操作**：
```bash
cd /Users/jacklee/Projects/TweetLens
npm run build
# 在 Chrome 中刷新插件
```

---

### 2. 推文没有标签显示

#### 可能原因 A：未配置 API Key

**检查**：
1. 点击插件图标
2. 点击「设置」
3. 确认 API Key 已填写

#### 可能原因 B：插件未启用

**检查**：
1. 点击插件图标
2. 确认显示「已启用」
3. 如果是「已禁用」，切换开关

#### 可能原因 C：API 调用失败

**检查**：
1. F12 打开 Chrome DevTools
2. 切换到 Console 标签
3. 查看是否有红色错误信息
4. 常见错误：
   - `API 请求失败: 401` → API Key 错误
   - `API 请求失败: 429` → 超出免费配额
   - `API 返回空响应` → 网络问题

---

### 3. 无法获取标签（重试后仍失败）

**可能原因**：
- 网络断开
- API 端点错误
- CORS 问题

**说明**：
插件会自动重试（每 5 秒一次，最多 3 次）。重试期间仅显示转圈动画，失败后显示重试按钮。

**解决**：
1. 检查网络连接
2. 确认 API Base URL 正确：
   ```
   https://generativelanguage.googleapis.com/v1beta
   ```
3. 在设置页面点击「测试连接」验证

---

### 4. 标签颜色显示异常

**可能原因**：深色/浅色模式适配问题

**解决**：
- 查看 `src/content/styles.css` 的 `@media (prefers-color-scheme: dark)` 规则
- 如果需要自定义，修改后重新构建

---

### 5. 构建失败

#### 错误：`npm run build` 报错

**常见原因**：
- Node 版本不兼容
- 依赖安装不完整
- TypeScript 类型错误

**解决**：
```bash
# 清除并重装依赖
rm -rf node_modules package-lock.json
npm install

# 重新构建
npm run build
```

---

### 6. Service Worker 错误

#### 症状：Background 不工作

**检查**：
1. 访问 `chrome://extensions/`
2. 找到 TweetLens
3. 点击「Service Worker」后的 `inspect` 链接
4. 查看 Console 中的错误

**常见错误**：
- `chrome.storage is not defined` → 权限问题
- `Failed to fetch` → API 调用失败

---

### 7. 推文检测不到

#### 症状：X 页面上没有任何反应

**可能原因**：
- Content Script 未注入
- DOM 结构变化

**检查**：
1. F12 打开 DevTools
2. Console 中输入：
   ```javascript
   document.querySelector('[data-tweetlens-analyzed]')
   ```
3. 如果返回 `null`，说明插件未运行

**解决**：
1. 刷新页面
2. 确认插件已启用
3. 查看 Console 是否有错误

---

### 8. 缓存问题

#### 症状：标签一直显示旧结果

**说明**：缓存默认保留 12 小时。

**解决**：
1. 打开设置页面
2. 点击「清除缓存」
3. 刷新 X 页面

---

### 9. 开发模式问题

#### `npm run dev` 后修改不生效

**解决**：
1. 确认文件已保存
2. Vite 会自动重新构建
3. 在 Chrome 中刷新插件（🔄 按钮）
4. 刷新 X 页面（F5）

---

## 调试技巧

### 查看 Content Script 日志

```javascript
// F12 → Console 标签
// 筛选：输入 "TweetLens"
```

### 查看 Background 日志

```
chrome://extensions/ 
→ TweetLens 
→ Service Worker: inspect
→ Console 标签
```

### 测试 API 连接

```javascript
// 在 Background Console 中运行
const config = await chrome.storage.sync.get('apiConfig');
console.log(config);
```

### 检查缓存

```javascript
// 在 Background Console 中运行
indexedDB.databases().then(console.log);
```

---

## 重置插件

### 完全重置（清除所有数据）

```javascript
// 在任意 DevTools Console 中运行
chrome.storage.sync.clear();
chrome.storage.local.clear();
indexedDB.deleteDatabase('TweetLensCache');
```

然后刷新插件。

---

## 联系支持

如果以上方法都无法解决问题：

1. 复制完整错误信息
2. 记录操作步骤
3. 提交 GitHub Issue，包含：
   - Chrome 版本
   - 操作系统
   - 错误截图
   - Console 日志
