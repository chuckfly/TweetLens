# TweetLens - 推文透视镜

[![GitHub release](https://img.shields.io/github/v/release/openAgi2/TweetLens)](https://github.com/openAgi2/TweetLens/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

一款 Chrome 浏览器插件，使用 AI 大模型自动分析 X (Twitter) 推文内容，识别政治倾向、信息质量和潜在风险。

[English README](./README_EN.md) · [安装指南](./INSTALL.md) · [使用说明](./USAGE.md) · [文档索引](./docs/README.md)

## 📦 下载安装

[**📥 前往 Releases 页面下载最新版本**](https://github.com/openAgi2/TweetLens/releases)

详细安装步骤：[INSTALL.md](./INSTALL.md)

## 为什么适合公开使用

- 配置、缓存和本地统计保存在浏览器本地，不依赖 TweetLens 自建后端
- 推文内容仅在分析时发送到用户自行配置的第三方模型 API，不经过 TweetLens 服务器中转
- 仓库仅保留面向用户和贡献者的公开文档，内部研发过程文档不公开

## 功能特点

- 🔍 **自动分析**：浏览推文时自动进行内容分析
- 🏷️ **多维度标签**：政治光谱、立场倾向、信息质量、修辞手法、风险提示
- 🎯 **精准识别**：阴谋论、幻想、割韭菜等特征内容
- 💾 **本地缓存**：分析结果缓存 12 小时，防爆内存与磁盘
- 🔄 **异常重试**：失败后 5 秒自动重试（最多 3 次）
- 🚀 **性能优化**：按页面顺序从上到下加载，渐进延迟分散流量
- ⚙️ **自动保存**：设置项即改即存，实时 Toast 反馈

## 安装

### 开发模式

```bash
# 克隆项目
git clone https://github.com/openAgi2/TweetLens.git
cd TweetLens

# 安装依赖
npm install

# 开发模式（热重载）
npm run dev

# 构建生产版本
npm run build
```

### 加载插件

1. 打开 Chrome，访问 `chrome://extensions/`
2. 开启「开发者模式」
3. 点击「加载已解压的扩展程序」
4. 选择 `dist` 目录

## 配置

1. 点击插件图标 → 设置
2. 填入 API 配置：
   - **Base URL**: `https://generativelanguage.googleapis.com/v1beta`（默认）
   - **API Key**: 你的 Gemini API Key
   - **Model**: 选择模型（推荐 Gemini 2.5 Flash）
3. 点击「测试连接」验证配置
4. 保存设置

## 文档

- [INSTALL.md](./INSTALL.md) - 安装与升级
- [USAGE.md](./USAGE.md) - 使用说明与常见问题
- [PRIVACY.md](./PRIVACY.md) - 隐私与数据处理说明
- [CONTRIBUTING.md](./CONTRIBUTING.md) - 贡献指南
- [SECURITY.md](./SECURITY.md) - 安全反馈说明
- [docs/README.md](./docs/README.md) - 文档目录与内部归档约定

## 参与贡献

欢迎通过 Issue 和 Pull Request 参与改进。提交前请至少运行一次 `npm run build`，并避免提交 API Key、测试账号、内部排障笔记或其他非公开材料。

## 技术栈

- TypeScript
- Vite + @crxjs/vite-plugin
- Chrome Extension Manifest V3
- Dexie.js (IndexedDB)

## 许可证

[MIT](./LICENSE)
