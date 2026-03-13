# TweetLens 隐私政策

**最后更新**：2026-01-22  
**版本**：v0.3.0

---

## 概述

TweetLens（推文透视镜）尊重并保护用户隐私。本插件**不收集任何个人信息**。配置、缓存和统计数据保存在浏览器本地；当您启用分析功能时，推文内容会发送到**您自行配置的第三方模型 API** 进行处理，且不会经过 TweetLens 自建服务器。

---

## 数据收集

### TweetLens 不收集以下数据：

- ❌ 个人身份信息（姓名、邮箱、电话）
- ❌ 浏览历史
- ❌ 推文内容（不存储到我们的服务器）
- ❌ 用户行为数据
- ❌ 设备信息
- ❌ IP 地址

---

## 数据使用

### 1. 推文内容分析

- **处理方式**：推文内容仅在分析时发送到**您自己配置的第三方模型 API**（如 Google Gemini 或 OpenAI）
- **存储位置**：分析结果仅存储在**您的浏览器本地** IndexedDB
- **过期时间**：12 小时后自动删除
- **传输对象**：TweetLens **不会**将推文内容发送到我们的任何服务器

### 2. API 配置

- **存储方式**：您的 API Key 使用 Chrome 的 `chrome.storage.sync` 安全存储
- **存储位置**：仅在您的浏览器本地（如启用同步，则同步到您的 Google 账号）
- **访问权限**：仅 TweetLens 插件可访问
- **传输对象**：API Key **不会**发送给 TweetLens 开发者

### 3. 统计数据

- **统计内容**：API 调用次数、缓存命中次数、分析成功/失败次数
- **存储位置**：仅在您的浏览器本地
- **用途**：仅供您个人查看插件使用情况

---

## 第三方服务

### Google Gemini API（可选）

如果您配置使用 Google Gemini API：

- 推文内容会发送到 **Google** 进行分析
- 请参阅 [Google AI 服务条款](https://ai.google.dev/terms)
- 请参阅 [Google 隐私政策](https://policies.google.com/privacy)

### OpenAI API（可选）

如果您配置使用 OpenAI API：

- 推文内容会发送到 **OpenAI** 进行分析
- 请参阅 [OpenAI 服务条款](https://openai.com/policies/terms-of-use)
- 请参阅 [OpenAI 隐私政策](https://openai.com/policies/privacy-policy)

⚠️ **重要说明**：
- TweetLens 仅作为中间件，将您的请求转发到您配置的 API
- 我们**不控制**第三方服务如何处理您的数据
- 您对第三方 API 的使用需遵守其服务条款

---

## 数据安全

### 本地存储安全

- ✅ 配置、缓存和统计数据存储在浏览器本地
- ✅ API Key 使用 Chrome 安全存储机制
- ✅ 不经过 TweetLens 的任何服务器中转
- ✅ 缓存数据 12 小时后自动过期

### 传输安全

- ✅ 与第三方 API 的通信使用 HTTPS 加密
- ✅ API Key 在请求头中安全传输

---

## 权限说明

TweetLens 申请以下 Chrome 权限：

| 权限 | 用途 | 数据访问 |
|------|------|----------|
| `storage` | 存储 API 配置和缓存数据 | 仅本地，不上传 |
| `activeTab` | 在 X/Twitter 页面注入脚本 | 仅读取推文文本 |
| `alarms` | 定期清理过期缓存 | 无数据访问 |
| `host_permissions: *.x.com, *.twitter.com` | 仅在 X/Twitter 运行 | 仅读取推文文本 |

---

## 用户控制

### 您可以随时：

1. **停止分析**：点击插件图标关闭自动分析
2. **清除缓存**：设置页面 → 清除缓存
3. **删除配置**：设置页面 → 清空 API Key
4. **卸载插件**：Chrome 扩展管理 → 移除 TweetLens

### 卸载后数据处理

卸载 TweetLens 后：
- ✅ 所有本地数据（API Key、缓存、统计）自动删除
- ✅ Chrome 自动清理 IndexedDB 数据库
- ✅ 不会有任何残留数据

---

## 儿童隐私

TweetLens 不针对 13 岁以下儿童，也不会故意收集儿童的个人信息。

---

## 政策更新

我们可能会更新此隐私政策。更新后会：
- 在此页面公布新版本
- 更新顶部的"最后更新"日期
- 重大变更会在插件更新说明中通知

---

## 免责声明

### 分析结果准确性

- TweetLens 的标签由第三方 AI 自动生成（Google Gemini 或 OpenAI）
- **仅供参考**，不代表插件开发者的立场或观点
- 用户应保持独立思考，结合多方信息进行判断
- 开发者不对 AI 分析结果的准确性承担责任

### 第三方服务

- TweetLens 不对第三方 API（Google、OpenAI）的服务质量、数据处理方式负责
- 用户对第三方 API 的使用需自行承担风险

---

## 联系我们

如有隐私相关问题或疑虑，请通过以下方式联系：

- **GitHub Issues**: [https://github.com/openAgi2/TweetLens/issues](https://github.com/openAgi2/TweetLens/issues)

---

## 开源透明

TweetLens 是完全开源的项目：

- **源代码**: [https://github.com/openAgi2/TweetLens](https://github.com/openAgi2/TweetLens)
- **许可证**: MIT License
- 欢迎审查代码，确认我们的隐私承诺

---

**TweetLens 开发团队**  
2026 年 1 月
