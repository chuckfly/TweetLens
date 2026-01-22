# TweetLens 快速参考

## 🚀 5 分钟上手

```bash
# 1. 构建
npm run build

# 2. 加载到 Chrome
# chrome://extensions/ → 开发者模式 → 加载 dist/

# 3. 配置 API
# 点击图标 → 设置 → 填入 Gemini API Key

# 4. 测试
# 访问 x.com 查看标签
```

## 📝 常用命令

```bash
npm run dev      # 开发模式（热重载）
npm run build    # 生产构建
./quick-start.sh # 一键构建+说明
```

## 🏷️ 标签速查

| 类别 | 示例 |
|------|------|
| 政治 | 左翼、右翼、极左、极右 |
| 立场 | 反美、反华、反川 |
| 实体 | 拜登、马斯克、OpenAI 等（移除“特朗普”） |
| 质量 | 讽刺、断章取义、未经证实 |
| 来源 | 听床师、轮媒风格、官媒风格 |
| 风险 | 割韭菜、鸡汤、煽动仇恨 |
| 领域 | 政治、财经、科技、社会 |

## 🔧 常见操作

### 修改 Prompt
编辑 `src/shared/prompt.ts` → 重新构建

### 修改标签颜色
编辑 `src/shared/constants.ts` 中的 `TAG_COLORS`

### 修改标签显示样式
编辑 `src/content/styles.css`

### 调试 Content Script
Chrome DevTools → Console 选项卡

### 调试 Background
Chrome Extensions → TweetLens → Service Worker → inspect

## 🐛 常见问题速查

| 问题 | 解决 |
|------|------|
| 推文无标签 | 检查 API Key 配置 |
| 显示"分析失败" | 查看 Console 日志 |
| 标签颜色不对 | 检查深色/浅色模式 |
| 构建失败 | `rm -rf node_modules && npm install` |

## 📂 关键文件位置

```
src/shared/prompt.ts      # 分析 Prompt
src/shared/constants.ts   # 标签颜色、配置
src/content/tag-renderer.ts  # 标签 UI
src/background/api-client.ts # API 调用
src/manifest.json         # 插件配置
```

## 🎨 自定义标签颜色

```typescript
// 缓存 12 小时
export const CACHE_EXPIRY_HOURS = 12;
// 重试间隔 5 秒
const RETRY_DELAY_MS = 5000;
// 并发限制 1-10
const maxConcurrentRequests = 3;
```

## 🔗 快速链接

- Gemini API: https://makersuite.google.com/app/apikey
- Chrome Extensions: chrome://extensions/
- 项目文档: 查看 PRD.md / USAGE.md
