# TweetLens 项目开发总结

## 项目信息

- **项目名称**: TweetLens - 推文透视镜
- **版本**: v0.3.0
- **项目路径**: `/Users/jacklee/Projects/TweetLens`
- **创建日期**: 2026-01-21
- **最后更新**: 2026-01-22
- **技术栈**: TypeScript + Vite + Chrome Extension Manifest V3

---

## 已完成功能

### ✅ 核心功能

1. **推文自动检测**
   - MutationObserver 监听 X 页面 DOM 变化
   - 自动识别新加载的推文
   - 解析推文文本、作者、ID

2. **AI 分析**
   - 调用 Gemini API 进行内容分析
   - 支持自定义 API 端点和模型
   - 多维度标签分类（8 大类，50+ 标签）

3. **标签可视化**
   - 标签显示在推文正下方
   - 格式：`标签1 | 标签2 | 标签3`
   - 颜色编码：政治光谱（蓝/红）、风险（橙/红）、质量（黄）等
   - 鼠标悬停显示置信度和分析理由

4. **缓存机制**
   - IndexedDB 本地缓存分析结果
   - 12 小时自动过期（防爆磁盘）
   - 避免重复 API 调用，节省费用

5. **配置管理**
   - Options 页面配置 API
   - 测试连接功能
   - 全局开关控制
   - 自动分析开关

6. **统计数据**
   - 已分析推文数量
   - API 调用次数
   - 缓存命中次数

---

## 技术实现

### 模块架构

```
├── Background Service Worker
│   ├── 消息路由和处理
│   ├── Gemini API 调用封装
│   └── IndexedDB 缓存管理
├── Content Script
│   ├── DOM 监听 (MutationObserver)
│   ├── 推文解析（提取文本/ID/作者）
│   └── 标签 UI 渲染
├── Popup UI
│   ├── 开关控制
│   └── 统计展示
├── Options UI
│   ├── API 配置表单
│   ├── 连接测试
│   └── 缓存管理
└── Shared
    ├── 类型定义
    ├── 常量（标签颜色、Prompt）
    ├── 存储封装
    └── 消息通信
```

### 关键技术点

1. **Prompt 工程**
   - 完整的标签池定义（8 大类）
   - 严格的输出格式要求（JSON）
   - 宁缺毋滥的分析原则

2. **DOM 解析**
   - 多选择器策略应对 X 的复杂 DOM
   - 推文 ID 提取算法
   - 防重复分析机制

3. **缓存策略**
   - 推文 ID 作为唯一键
   - 过期时间戳自动清理
   - 缓存命中统计

4. **错误处理**
   - API 调用失败自动重试（最多 3 次，间隔 5 秒）
   - 失败后仅显示重试按钮
   - 重试过程中仅显示转圈动画

---

## 标签体系设计

### A. 内容类型
观点、信息、情绪、营销、互动、求助

### B. 政治光谱
左翼、右翼、极左、极右

### C. 立场倾向
反美、反华、反俄、挺川、反川

### D. 信息质量
讽刺、断章取义、移花接木、无中生有、未经证实、标题党

### E. 修辞手法
诉诸情绪、诉诸权威、阴谋叙事、稀缺紧迫、群体压力、幻想、威胁恐吓

### F. 特殊来源
听床师、轮媒风格、官媒风格、营销号

### G. 风险标签
割韭菜、鸡汤、煽动仇恨、带节奏

### H. 领域标签
政治、财经、科技、社会、国际

---

## 文件清单

### 核心代码 (src/)

| 文件 | 行数 | 说明 |
|------|------|------|
| manifest.json | 46 | Chrome Extension 配置 |
| background/index.ts | 65 | Service Worker 入口 |
| background/api-client.ts | 82 | Gemini API 封装 |
| background/cache-manager.ts | 45 | IndexedDB 缓存 |
| content/index.ts | 59 | Content Script 入口 |
| content/tweet-observer.ts | 36 | DOM 监听 |
| content/tweet-parser.ts | 58 | 推文解析 |
| content/tag-renderer.ts | 90 | 标签渲染 |
| content/styles.css | 73 | 注入样式 |
| popup/index.html | 50 | Popup 页面 |
| popup/index.ts | 32 | Popup 逻辑 |
| popup/styles.css | 120 | Popup 样式 |
| options/index.html | 88 | Options 页面 |
| options/index.ts | 85 | Options 逻辑 |
| options/styles.css | 180 | Options 样式 |
| shared/types.ts | 72 | 类型定义 |
| shared/constants.ts | 103 | 常量配置 |
| shared/prompt.ts | 130 | 分析 Prompt |
| shared/storage.ts | 104 | 存储封装 |
| shared/message.ts | 76 | 消息类型 |

### 文档

| 文件 | 说明 |
|------|------|
| PRD.md | 产品需求文档 (10KB) |
| README.md | 项目说明 |
| USAGE.md | 使用指南 |
| TEST.md | 测试清单 |
| SUMMARY.md | 本文档 |

### 配置

| 文件 | 说明 |
|------|------|
| package.json | 依赖配置 |
| tsconfig.json | TypeScript 配置 |
| vite.config.ts | Vite 构建配置 |
| .gitignore | Git 忽略规则 |

---

## 构建产物

```bash
npm run build
```

生成 `dist/` 目录，包含：
- manifest.json
- service-worker (background)
- content scripts
- popup/options 页面
- 图标资源

---

## 待优化项（技术债）

### P1 - 功能缺失

- [x] API 调用失败重试机制
- [x] 请求并发限制（防 API 限流）
- [ ] 手动分析按钮（单条推文）
- [ ] 标签过滤（只显示特定类别）

### P2 - 用户体验

- [x] 加载动画优化（仅转圈，无文字）
- [x] 错误提示更友好（重试按钮替代文字）
- [ ] 深色模式完全适配
- [ ] 标签点击展开详情

### P3 - 高级功能

- [ ] 自定义 Prompt 编辑
- [ ] 分析历史记录
- [ ] 标签统计可视化
- [ ] 社区纠正标签
- [ ] 批量分析

### P4 - 技术改进

- [ ] 单元测试覆盖
- [ ] E2E 测试
- [ ] CI/CD 流程
- [ ] 性能优化（虚拟滚动）
- [ ] 错误监控（Sentry）

---

## 已知问题

1. X 的 DOM 结构可能变化，导致推文检测失效
2. Gemini API 有时返回非 JSON 格式（需要更强的解析）
3. 大量推文同时加载时可能触发 API 限流（已加入并发限制与顺序加载）
4. 暂不支持引用推文、线程推文的分析

---

## 性能指标

### 预期表现

- 首次分析：1-3 秒（API 调用）
- 缓存命中：< 100ms
- 内存占用：< 50MB
- CPU 占用：可忽略（MutationObserver 高效）

### API 成本

- Gemini 2.5 Flash 免费额度：1500 次/天
- 每次分析约 500-1000 tokens
- 缓存机制大幅减少实际调用

## v0.3 - 稳定性与交互优化 (2026-01-22) ✅

### 1. 性能增强
- **顺序加载**：推文按从上到下顺序分析，符合用户阅读习惯。
- **并发控制**：可自定义 `maxConcurrentRequests` (1-10)，有效防止 API 并发尖刺。
- **渐进延迟**：初始加载采用 100ms 步进延迟，平滑请求分布。

### 2. 交互与 UI
- **视觉极简**：移除标签行左侧 🏷️ 前缀；加载仅显示转圈；失败仅显示重试按钮。
- **自动保存**：设置页面修改即存（1秒延迟），配备 Toast 实时反馈。
- **Toast 提示**：右上角非阻塞通知替代传统 `alert`/`confirm`。

### 3. 鲁棒性
- **自动重试**：失败后 5 秒自动重试，最多 3 次。
- **解析增强**：强化 JSON 提取逻辑，支持处理混合文本或多个代码块输出。
- **内存优化**：IndexedDB 缓存过期时长由 30 天缩短至 12 小时。

### v0.2 (1 周内)

- [x] 智能字数过滤
- [x] 实体标签系统
- [x] 完善错误处理
- [x] 添加重试机制
- [x] 优化 Prompt（提升准确率）

### v0.3 (已完成) ✅

- [x] 顺序加载（从上到下）
- [x] 渐进延迟（100ms 步进）
- [x] 并发控制（可配置 1-10）
- [x] 自动重试（3 次/5 秒间隔）
- [x] 设置自动保存 + Toast
- [x] UI 极简化（移除文字干扰）

### v1.0 (3 个月内)

- [ ] 支持更多平台（Facebook、Reddit）
- [ ] 社区标签纠正
- [ ] 标签统计可视化
- [ ] Chrome Web Store 发布

---

## 团队协作建议

### Git 工作流

```bash
# 开发新功能
git checkout -b feature/标签过滤

# 提交
git commit -m "feat: 添加标签过滤功能"

# 推送
git push origin feature/标签过滤
```

### Code Review 重点

- Prompt 修改需谨慎测试
- DOM 选择器要有多重备份
- API 调用必须有错误处理
- UI 变更要测试深色模式

---

## 联系方式

- GitHub: [项目仓库地址]
- 邮箱: [联系邮箱]
- 讨论: [Discord/Telegram 群组]

---

**感谢使用 TweetLens！帮助你看清推文背后的真相。**
