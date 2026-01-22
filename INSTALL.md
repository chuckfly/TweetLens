# TweetLens 安装教程

> 由于 TweetLens 涉及政治内容分析，暂未在 Chrome Web Store 发布。请按以下步骤手动安装。

---

## 📦 方式一：下载预构建版本（推荐）

### 1. 下载插件

访问 [GitHub Releases](https://github.com/yourusername/TweetLens/releases) 下载最新版本：

- **文件名**：`TweetLens-v0.3.0.zip`
- **大小**：约 200KB

### 2. 解压文件

将下载的 ZIP 文件解压到任意目录，例如：
```
/Users/你的用户名/TweetLens
```

⚠️ **重要**：解压后不要删除这个文件夹，Chrome 需要持续访问它。

### 3. 加载到 Chrome

#### 步骤 1：打开扩展管理页面
在 Chrome 地址栏输入：
```
chrome://extensions/
```

#### 步骤 2：开启开发者模式
在页面右上角，开启「**开发者模式**」开关。

![开发者模式](https://developer.chrome.com/static/docs/extensions/get-started/tutorial/hello-world/image/extensions-page-e0d64d89a6acf_1920.png)

#### 步骤 3：加载插件
点击「**加载已解压的扩展程序**」，选择刚才解压的文件夹。

#### 步骤 4：确认安装
看到 TweetLens 图标出现在扩展列表中，说明安装成功！🎉

### 4. 配置 API

安装后需要配置 AI API 才能使用：

1. 点击 Chrome 工具栏的 TweetLens 图标 🔍
2. 点击「⚙️ 设置」
3. 填入 API 配置（见下方）

---

## 🔧 方式二：从源码构建

### 1. 安装依赖

```bash
# 克隆仓库
git clone https://github.com/yourusername/TweetLens.git
cd TweetLens

# 安装依赖
npm install
```

### 2. 构建插件

```bash
npm run build
```

构建完成后，`dist/` 目录即为插件文件。

### 3. 加载到 Chrome

按照「方式一」的步骤 3，选择 `dist/` 目录加载。

---

## 🔑 配置 API Key

### 方案 1：使用 Google Gemini（推荐，免费）

#### 获取 API Key

1. 访问 [Google AI Studio](https://makersuite.google.com/app/apikey)
2. 登录 Google 账号
3. 点击「Create API Key」
4. 复制生成的 Key

#### 配置插件

1. 打开 TweetLens 设置页面
2. 填入配置：
   - **API Base URL**: `https://generativelanguage.googleapis.com/v1beta`
   - **API Key**: 粘贴刚才复制的 Key
   - **Model**: 选择 `Gemini 2.5 Flash (推荐)`
3. 点击「**测试连接**」验证
4. 修改后会自动保存（1 秒延迟）

#### 免费额度

- ✅ 每天 1500 次请求
- ✅ 每分钟 15 次请求
- ✅ 完全免费

### 方案 2：使用 OpenAI API

#### 获取 API Key

1. 访问 [OpenAI Platform](https://platform.openai.com/api-keys)
2. 登录账号
3. 创建新的 API Key

#### 配置插件

1. 打开 TweetLens 设置页面
2. 填入配置：
   - **API Base URL**: `https://api.openai.com`
   - **API Key**: 你的 OpenAI API Key
   - **Model**: 选择 `gpt-4o-mini`
3. 点击「测试连接」验证

#### 费用

- 💰 gpt-4o-mini: $0.15 / 1M tokens（输入）
- 💰 gpt-4: $5.00 / 1M tokens（输入）

⚠️ **推荐使用 Gemini 免费版**。

---

## ✅ 验证安装

### 1. 访问 X.com

打开 [x.com](https://x.com) 或 [twitter.com](https://twitter.com)

### 2. 查看标签

浏览推文时，应该会在推文下方看到：
- 转圈动画（分析中）
- 标签（分析完成）

### 3. 测试案例

找一条政治类推文，应该会看到类似标签：
```
左翼 | 诉诸情绪 | 政治
```

---

## 🔧 常见问题

### 问题 1：推文没有标签

**可能原因**：
- ❌ API Key 未配置
- ❌ 插件未启用
- ❌ API 调用失败

**解决方法**：
1. 点击插件图标，确认显示「已启用」
2. 打开设置页面，点击「测试连接」
3. 按 F12 打开 DevTools，查看 Console 是否有错误

### 问题 2：显示「分析失败」

**解决方法**：
1. 检查网络连接
2. 确认 API Key 正确
3. 点击 🔄 重试按钮（会自动重试 3 次）

### 问题 3：标签不准确

**说明**：
- AI 分析有主观性，仅供参考
- 鼠标悬停查看「置信度」
- 低于 0.7 的结果需谨慎对待

### 问题 4：更新插件

**手动更新方法**：
1. 访问 [GitHub Releases](https://github.com/yourusername/TweetLens/releases)
2. 下载最新版本
3. 解压到原位置（覆盖旧文件）
4. 访问 `chrome://extensions/`
5. 点击 TweetLens 的刷新按钮 🔄

---

## 🛡️ 隐私说明

- ✅ 推文内容仅发送到你配置的 API（Google/OpenAI）
- ✅ 不经过 TweetLens 的任何服务器
- ✅ 分析结果仅存储在本地浏览器
- ✅ 插件不收集任何个人信息

详见：[隐私政策](./PRIVACY.md)

---

## 📚 使用指南

完整使用说明请查看：[USAGE.md](./USAGE.md)

---

## 🐛 故障排查

详细故障排查指南：[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

## 💬 反馈与支持

- **GitHub Issues**: [提交问题](https://github.com/yourusername/TweetLens/issues)
- **文档**: [查看文档](https://github.com/yourusername/TweetLens)

---

**安装遇到问题？**欢迎在 GitHub Issues 提问！
