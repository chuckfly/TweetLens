# TweetLens 项目交接文档 (HANDOVER)

## 1. 项目概况
- **名称**: TweetLens (推文透视镜)
- **路径**: `/Users/jacklee/Projects/TweetLens`
- **版本**: v0.2
- **功能**: X (Twitter) 推文 AI 自动化标签分析插件。

## 2. 技术规格
- **框架**: TypeScript + Vite + CRXJS (Manifest V3)
- **AI 协议**: 
  - Gemini 原生 (Header: `x-goog-api-key`)
  - OpenAI 兼容 (Header: `Authorization: Bearer`, 用于本地反代 `http://127.0.0.1:8045/v1`)
- **存储**: Dexie.js (IndexedDB) 用于 12 小时分析缓存（防爆磁盘）。
- **UI**: 原生 CSS 注入。

## 3. 核心文件索引
- `src/background/api-client.ts`: API 分发逻辑 (Gemini vs OpenAI)。
- `src/content/tag-renderer.ts`: 核心注入算法，修复了标签位置偏移问题。
- `src/shared/prompt.ts`: 标签分类大脑，包含 v0.2 新增的实体识别池。
- `src/shared/utils.ts`: 包含字数过滤逻辑（最小 15 字符）。

## 4. 已实现里程碑
- [x] v0.1: 基础链路通车，支持多协议 API 调用。
- [x] v0.2: 智能过滤短推文，引入实体识别池。
- [x] v0.3: 稳定性重构。引入顺序加载、渐进延迟、自动重试与设置项自动保存。

## 5. 待办事项 (P0)
- [ ] **标签详情弹窗**: 点击标签显示 `reason`（分析理由）和 `confidence`（置信度）。
- [ ] **设置页增强**: 允许用户自定义字数过滤阈值，并提供标签分类过滤开关。
- [ ] **UI 优化**: 改进加载动画，确保在 X 的各种变体 DOM 中都能完美对齐。

## 6. 开发命令
```bash
npm install     # 安装
npm run dev     # 实时开发
npm run build   # 构建生产版 (输出至 dist/)
```
