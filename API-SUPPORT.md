# TweetLens 支持的 API 格式

TweetLens 现在支持**两种 API 格式**，会根据 Base URL 自动识别：

---

## 格式 1：Gemini 原生 API（推荐）

### 配置示例

```
API Base URL: https://generativelanguage.googleapis.com/v1beta
API Key:      AIzaSy... (从 Google AI Studio 获取)
模型:          gemini-2.5-flash-preview-05-20
```

### 获取 API Key

1. 访问：https://makersuite.google.com/app/apikey
2. 登录 Google 账号
3. 点击「Create API Key」
4. 复制生成的 Key

### 免费额度

- ✅ 每天 1500 次请求
- ✅ 每分钟 15 次请求
- ✅ 完全免费

---

## 格式 2：OpenAI 兼容 API

### 适用场景

- 使用本地 API 代理（如沉浸式翻译的代理）
- 使用 OpenAI API
- 使用其他兼容 OpenAI 格式的服务

### 配置示例（沉浸式翻译代理）

```
API Base URL: http://127.0.0.1:8045
API Key:      sk-... (你的 OpenAI Key 或代理 Key)
模型:          gemini-2.5-flash-lite
```

### 配置示例（OpenAI 官方）

```
API Base URL: https://api.openai.com
API Key:      sk-... (OpenAI API Key)
模型:          gpt-4o-mini
```

### 要求

- Base URL 必须支持 `/v1/chat/completions` 端点
- 支持 OpenAI 的请求/响应格式
- 如果是本地代理，确保服务已启动

---

## 自动识别逻辑

TweetLens 根据 **Base URL** 自动判断使用哪种格式：

| Base URL 包含 | 使用格式 |
|--------------|---------|
| `googleapis.com` 或 `generativelanguage` | Gemini 原生 |
| 其他任何地址 | OpenAI 兼容 |

---

## 测试连接

配置完成后，点击「测试连接」按钮验证：

- ✅ 连接成功：配置正确
- ❌ 连接失败：检查以下项
  - Base URL 是否正确
  - API Key 是否有效
  - 本地代理是否运行（如适用）
  - 网络连接是否正常

---

## 使用本地代理的注意事项

如果你使用**沉浸式翻译的本地代理** (`http://127.0.0.1:8045`)：

### ✅ 优点
- 可以复用已配置的服务
- 无需额外获取 API Key
- 统一管理所有 AI 调用

### ⚠️ 注意
- 确保沉浸式翻译在运行
- 代理服务必须支持你配置的模型
- 插件关闭后代理可能停止

### 🔧 故障排查

**问题**：显示「连接失败」

**检查**：
1. 沉浸式翻译是否正在运行
2. 在浏览器中访问 `http://127.0.0.1:8045` 查看是否有响应
3. 查看沉浸式翻译的日志

**问题**：分析失败

**可能原因**：
- 代理服务不支持该模型
- API 配额耗尽
- 网络超时

---

## 推荐配置

### 方案 1：Gemini 官方（最稳定）
```
Base URL: https://generativelanguage.googleapis.com/v1beta
Key:      自己申请的 Gemini Key
Model:    gemini-2.5-flash-preview-05-20
```

### 方案 2：沉浸式翻译代理（复用配置）
```
Base URL: http://127.0.0.1:8045
Key:      sk-... (沉浸式翻译使用的 Key)
Model:    gemini-2.5-flash-lite
```

### 方案 3：OpenAI 官方（需付费）
```
Base URL: https://api.openai.com
Key:      sk-... (OpenAI API Key)
Model:    gpt-4o-mini
```

---

## 稳定性保障

### 1. 并发限制
TweetLens 默认限制并发请求数为 3，防止因瞬间请求过多被 API 服务商限速（429 错误）。用户可在设置页自定义此上限（建议 3-5）。

### 2. 鲁棒的 JSON 解析
针对某些模型输出可能包含 Markdown 代码块或额外文字的情况，TweetLens 采用了深度提取逻辑：
- 优先提取所有 ` ```json ` 块。
- 若无代码块，则尝试匹配最外层的 `{}` 结构。
- 支持处理嵌套的 JSON 数据，确保解析成功率。

### 3. 自动重试
遇到网络波动或临时故障，插件将自动进行 3 次重试（5秒间隔）。

| 服务 | 费用 | 免费额度 |
|------|------|----------|
| Gemini 2.5 Flash | 免费 | 1500 次/天 |
| OpenAI GPT-4o-mini | $0.15 / 1M tokens 输入 | 无 |
| OpenAI GPT-4 | $5 / 1M tokens 输入 | 无 |

推荐优先使用 **Gemini 免费版**。
