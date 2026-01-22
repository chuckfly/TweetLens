# TweetLens - 推文透视镜

[![GitHub release](https://img.shields.io/github/v/release/chuckfly/TweetLens)](https://github.com/chuckfly/TweetLens/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

一款 Chrome 浏览器插件，使用 AI 大模型自动分析 X (Twitter) 推文内容，识别政治倾向、信息质量和潜在风险。

## 📦 下载安装

[**📥 下载最新版本 (v0.3.0)**](https://github.com/chuckfly/TweetLens/releases/latest/download/TweetLens-v0.3.0.zip)

详细安装步骤：[INSTALL.md](./INSTALL.md)

## 功能特点

- 🔍 **自动分析**：浏览推文时自动进行内容分析
- 🏷️ **多维度标签**：政治光谱、立场倾向、信息质量、修辞手法、风险提示
- 🎯 **精准识别**：听床师、轮媒风格、割韭菜等特征内容
- 💾 **本地缓存**：分析结果缓存 12 小时，防爆内存与磁盘
- 🔄 **异常重试**：失败后 5 秒自动重试（最多 3 次）
- 🚀 **性能优化**：按页面顺序从上到下加载，渐进延迟分散流量
- ⚙️ **自动保存**：设置项即改即存，实时 Toast 反馈

## 安装

### 开发模式

```bash
# 克隆项目
git clone https://github.com/yourusername/TweetLens.git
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

## 标签说明

| 类别 | 标签示例 |
|------|----------|
| 政治光谱 | 左翼、右翼、极左、极右 |
| 立场倾向 | 反美、反华、反川 |
| 信息质量 | 讽刺、断章取义、未经证实 |
| 修辞手法 | 诉诸情绪、阴谋叙事、威胁恐吓 |
| 特殊来源 | 听床师、轮媒风格、官媒风格 |
| 风险标签 | 割韭菜、鸡汤、煽动仇恨 |

## 技术栈

- TypeScript
- Vite + @crxjs/vite-plugin
- Chrome Extension Manifest V3
- Dexie.js (IndexedDB)

## 许可证

MIT
