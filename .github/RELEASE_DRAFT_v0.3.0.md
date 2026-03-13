# TweetLens v0.3.0 - 首个公开版本

> 🎉 TweetLens 现已开源！这是首个面向公众的稳定版本。

## 关于 TweetLens

TweetLens（推文透视镜）是一款 Chrome 浏览器插件，使用 AI 大模型自动分析 X (Twitter) 推文内容，识别政治倾向、信息质量和潜在风险。

## 核心特性

- 🔍 **自动分析**：浏览推文时自动进行内容分析
- 🏷️ **多维度标签**：政治光谱、立场倾向、信息质量、修辞手法、风险提示
- 🎯 **精准识别**：阴谋论、幻想、割韭菜等特征内容
- 💾 **本地缓存**：分析结果缓存 12 小时，防爆内存与磁盘
- 🔄 **异常重试**：失败后 5 秒自动重试（最多 3 次）
- 🚀 **性能优化**：按页面顺序从上到下加载，渐进延迟分散流量
- ⚙️ **自动保存**：设置项即改即存，实时 Toast 反馈

## 隐私与安全

- ✅ 配置、缓存和统计数据保存在浏览器本地
- ✅ 推文内容仅在分析时发送到用户自行配置的第三方模型 API
- ✅ 不依赖 TweetLens 自建后端，不经过我们的服务器中转
- ✅ 插件不收集任何个人信息
- ✅ 完全开源，代码可审查

详见：[隐私政策](./PRIVACY.md)

## 安装方式

### 方式一：下载预构建版本（推荐）

1. 从 [Releases](https://github.com/openAgi2/TweetLens/releases) 下载 `TweetLens-v0.3.0.zip`
2. 解压到任意目录
3. 打开 Chrome，访问 `chrome://extensions/`
4. 开启「开发者模式」
5. 点击「加载已解压的扩展程序」，选择解压后的文件夹

### 方式二：从源码构建

```bash
git clone https://github.com/openAgi2/TweetLens.git
cd TweetLens
npm install
npm run build
```

然后在 Chrome 中加载 `dist/` 目录。

详细安装步骤：[INSTALL.md](./INSTALL.md)

## 配置 API

安装后需要配置 AI API 才能使用：

### 推荐：Google Gemini（免费）

1. 访问 [Google AI Studio](https://makersuite.google.com/app/apikey) 获取 API Key
2. 打开 TweetLens 设置页面
3. 填入配置：
   - **API Base URL**: `https://generativelanguage.googleapis.com/v1beta`
   - **API Key**: 你的 Gemini API Key
   - **Model**: 选择 `Gemini 2.5 Flash (推荐)`
4. 点击「测试连接」验证

**免费额度**：每天 1500 次请求，完全免费

### 可选：OpenAI API

也支持使用 OpenAI API（需付费）。详见 [INSTALL.md](./INSTALL.md)

## 技术栈

- TypeScript
- Vite + @crxjs/vite-plugin
- Chrome Extension Manifest V3
- Dexie.js (IndexedDB)

## 参与贡献

欢迎通过 Issue 和 Pull Request 参与改进！

- [贡献指南](./CONTRIBUTING.md)
- [安全反馈](./SECURITY.md)
- [使用说明](./USAGE.md)

## 反馈与支持

- **GitHub Issues**: [提交问题](https://github.com/openAgi2/TweetLens/issues)
- **文档**: [查看完整文档](https://github.com/openAgi2/TweetLens)

## 许可证

[MIT License](./LICENSE)

---

**注意**：由于 TweetLens 涉及政治内容分析，暂未在 Chrome Web Store 发布。请通过手动安装方式使用。
