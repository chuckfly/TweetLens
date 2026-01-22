# TweetLens Chrome Web Store 发布指南

## 前置准备

### 1. 注册 Chrome Web Store 开发者账号

1. 访问 [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. 使用 Google 账号登录
3. **支付 $5 一次性注册费**（需要信用卡）
4. 填写开发者信息

⚠️ **注意**：
- 注册费不可退款
- 账号审核可能需要 1-2 个工作日
- 建议使用稳定的 Google 账号（避免使用临时账号）

---

## 发布前检查清单

### 2. 准备必需资料

#### A. 应用图标（已有 ✅）
- [x] 128x128 PNG（`assets/icons/icon128.png`）
- [x] 48x48 PNG（`assets/icons/icon48.png`）
- [x] 16x16 PNG（`assets/icons/icon16.png`）

#### B. 宣传图片（**必需制作**）

| 尺寸 | 用途 | 要求 |
|------|------|------|
| **1280x800** | 商店主图 | 必需，最多 5 张 |
| 440x280 | 小宣传图 | 可选 |
| 920x680 | 大宣传图 | 可选 |
| 1400x560 | 横幅图 | 推荐（展示在搜索结果） |

**制作建议**：
- 主图展示插件的核心功能（推文标签效果）
- 使用真实的 X/Twitter 界面截图
- 添加简短文字说明（如"AI 智能分析推文"）
- 保持风格统一，简洁专业

#### C. 文案内容

##### 简短描述（132 字符以内）
```
使用 AI 分析 X (Twitter) 推文，识别政治倾向、信息质量和潜在风险，帮你看清推文背后的真相
```

##### 详细描述（建议 500-1000 字）
```markdown
# TweetLens - 推文透视镜

一款强大的 Chrome 浏览器插件，使用 AI 大模型自动分析 X (Twitter) 推文内容，帮助你快速识别推文的内容类型、政治倾向、信息质量和潜在风险。

## 核心功能

🔍 **自动分析**
- 浏览推文时自动进行 AI 内容分析
- 支持 Google Gemini 和 OpenAI 兼容 API
- 智能过滤短推文，节省 API 配额

🏷️ **多维度标签**
- **政治光谱**：左翼、右翼、极左、极右
- **立场倾向**：反美、反华、挺川、反川
- **信息质量**：讽刺、断章取义、未经证实、无中生有
- **修辞手法**：诉诸情绪、阴谋叙事、威胁恐吓
- **特殊来源**：听床师、轮媒风格、官媒风格
- **风险标签**：割韭菜、鸡汤、煽动仇恨

🎯 **精准识别**
- 自动识别"听床师"（虚假内部消息）
- 检测"轮媒风格"特征话语
- 标记"割韭菜"诱导投资内容

💾 **本地缓存**
- 分析结果缓存 12 小时
- 避免重复 API 调用，节省费用
- 保护隐私，数据仅存储在本地

🚀 **性能优化**
- 按页面顺序从上到下加载
- 渐进延迟分散请求流量
- 自动重试机制（失败后 5 秒重试）

⚙️ **易于配置**
- 支持 Google Gemini API（每天 1500 次免费）
- 支持 OpenAI API
- 设置自动保存，即改即存

## 使用场景

✅ 刷 X 时快速识别信息可信度
✅ 避免被"听床师"内容误导
✅ 识别政治立场和情绪操控
✅ 防范"割韭菜"投资诱导
✅ 提升信息素养和批判性思维

## 隐私保护

- ✅ 推文内容仅发送到你配置的 API（默认 Google Gemini）
- ✅ 不经过第三方服务器
- ✅ 分析结果仅存储在本地浏览器
- ✅ 插件不收集任何个人信息
- ✅ 完全开源透明

## 开始使用

1. 安装插件
2. 获取 Google Gemini API Key（免费）
3. 点击插件图标 → 设置 → 填入 API Key
4. 访问 X.com，开始享受智能分析

## 支持与反馈

- GitHub: [项目仓库地址]
- 邮箱: [联系邮箱]
- 问题反馈: [GitHub Issues]

让 AI 帮你看清推文背后的真相！
```

#### D. 隐私政策（**必需**）

⚠️ **Chrome Web Store 强制要求提供隐私政策链接**

**选项 1：使用 GitHub Pages**
1. 在项目中创建 `PRIVACY.md`
2. 启用 GitHub Pages
3. 链接：`https://yourusername.github.io/TweetLens/PRIVACY`

**选项 2：使用专门的隐私政策生成器**
- https://www.privacypolicygenerator.info/
- https://www.freeprivacypolicy.com/

**隐私政策模板**：
```markdown
# TweetLens 隐私政策

最后更新：2026-01-22

## 数据收集

TweetLens **不收集任何个人信息**。

## 数据使用

- **推文内容**：仅发送到你配置的 API（Google Gemini 或 OpenAI）进行分析
- **API Key**：存储在浏览器本地，使用 Chrome 的 `chrome.storage.sync`
- **分析结果**：存储在浏览器本地 IndexedDB，12 小时后自动过期

## 第三方服务

- **Google Gemini API**：如果你使用 Gemini，推文内容会发送到 Google 进行分析
- **OpenAI API**：如果你使用 OpenAI，推文内容会发送到 OpenAI 进行分析

你的 API Key 和推文内容**不会**发送到 TweetLens 的任何服务器。

## 数据安全

- 所有数据存储在浏览器本地
- 不经过第三方服务器
- API Key 使用 Chrome 安全存储

## 联系我们

如有隐私问题，请联系：[你的邮箱]

## 政策更新

我们可能会更新此隐私政策。更新后会在此页面公布。
```

#### E. 分类与关键词

**主分类**：生产力工具（Productivity）

**关键词**（最多 5 个）：
- Twitter
- X
- AI
- 内容分析
- 信息质量

---

## 发布步骤

### 3. 打包插件

```bash
cd /Users/jacklee/Projects/TweetLens
npm run build

# 创建 ZIP 包
cd dist
zip -r ../tweetlens-v0.3.0.zip .
cd ..
```

⚠️ **注意**：
- 只打包 `dist/` 目录内容
- **不要**包含 `node_modules/`, `.git/`, `src/` 等源码
- ZIP 包大小限制：10MB（你的插件约 200KB，完全没问题）

### 4. 上传到 Chrome Web Store

1. 访问 [Developer Dashboard](https://chrome.google.com/webstore/devconsole)
2. 点击「新建商品」
3. 上传 `tweetlens-v0.3.0.zip`
4. 填写商品详情：
   - 商品名称：`TweetLens - 推文透视镜`
   - 简短描述：（见上方）
   - 详细描述：（见上方）
   - 类别：生产力工具
   - 语言：中文（简体）+ English（可选）
5. 上传宣传图片
6. 填写隐私政策链接
7. 选择可见性：
   - **公开**：任何人可安装
   - **不公开**：仅通过链接访问
   - **私有**：仅指定用户

### 5. 审核信息

#### 单一用途说明（Single Purpose）
```
TweetLens 的唯一用途是使用 AI 分析 X (Twitter) 推文内容，帮助用户识别推文的政治倾向、信息质量和潜在风险。
```

#### 权限说明（Permissions Justification）

| 权限 | 说明 |
|------|------|
| `storage` | 存储用户的 API 配置和分析结果缓存 |
| `activeTab` | 在 X/Twitter 页面注入内容脚本 |
| `alarms` | 定期清理过期缓存 |
| `host_permissions: *.x.com, *.twitter.com` | 仅在 X/Twitter 网站上运行 |

#### 测试账号（如果需要登录）
```
测试 URL: https://x.com
说明: 访问任意公开推文即可测试标签功能
不需要登录即可测试基本功能
```

### 6. 提交审核

点击「提交审核」后：
- ⏱️ 审核时间：1-3 个工作日（首次可能更久）
- 📧 结果通知：通过邮件发送
- ✅ 通过后自动发布（如果选择自动发布）

---

## 审核可能遇到的问题

### 常见拒绝原因

#### 1. 隐私政策缺失或不完整
❌ **问题**：未提供隐私政策链接
✅ **解决**：上传 PRIVACY.md 到 GitHub Pages

#### 2. 权限过度申请
❌ **问题**：申请了未使用的权限
✅ **解决**：移除 `activeTab`（如果未使用）

#### 3. 宣传图片不符合规范
❌ **问题**：图片质量低、尺寸不对、包含误导信息
✅ **解决**：使用高清截图，避免夸大宣传

#### 4. 政治敏感内容
❌ **问题**：标签涉及政治立场判断
✅ **解决**：
- 在描述中强调"信息素养工具"而非"政治立场判断"
- 说明标签基于 AI 分析，仅供参考
- 添加免责声明

**建议的免责声明**：
```
免责声明：
所有标签由 AI 自动生成，仅供参考，不代表插件开发者的立场。
用户应保持独立思考，结合多方信息进行判断。
```

#### 5. 外部 API 依赖
❌ **问题**：依赖外部 API 可能违反政策
✅ **解决**：
- 在描述中明确说明需要用户自己配置 API Key
- 插件本身不提供 API 服务
- 用户对自己的 API 使用负责

---

## 发布后管理

### 更新版本

```bash
# 1. 修改版本号
# package.json: "version": "0.3.1"
# manifest.json: "version": "0.3.1"

# 2. 构建新版本
npm run build
cd dist
zip -r ../tweetlens-v0.3.1.zip .

# 3. 上传到 Chrome Web Store
# Developer Dashboard → 你的插件 → 上传新版本
```

### 监控数据

在 Developer Dashboard 可以查看：
- 📊 安装量
- 📈 用户评分
- 💬 用户评论
- 🐛 崩溃报告

### 回应用户反馈

- 及时回复用户评论（提升评分）
- 在 GitHub Issues 收集功能建议
- 定期发布更新

---

## 替代发布方案

### 方案 1：仅 GitHub 发布
如果不想发布到 Chrome Web Store：

1. 在 GitHub Releases 发布 ZIP 包
2. 用户手动下载安装
3. 优点：无审核限制
4. 缺点：用户需手动更新

### 方案 2：内部分发
如果只想小范围测试：

1. 选择「私有」可见性
2. 添加测试用户的 Google 账号
3. 测试通过后再改为公开

### 方案 3：Edge Add-ons 同时发布
Microsoft Edge 也支持 Chrome 插件：

1. 访问 [Edge Add-ons](https://partner.microsoft.com/en-us/dashboard/microsoftedge/)
2. 上传相同的 ZIP 包
3. 审核相对宽松

---

## 完整发布时间线

| 阶段 | 预计时间 |
|------|----------|
| 准备资料（截图、隐私政策） | 2-4 小时 |
| 注册开发者账号 | 1-2 天（审核） |
| 首次提交审核 | 3-7 天 |
| 修改后重新提交（如被拒） | 1-3 天 |
| 发布后自然增长 | 持续 |

**总时间**：最快 1 周，正常 2 周

---

## 推荐发布前优化

### 1. 添加使用教程
在 Options 页面添加「新手引导」：
- 如何获取 Gemini API Key
- 如何配置插件
- 标签含义说明

### 2. 错误提示优化
- API Key 未配置时，弹出设置引导
- API 调用失败时，显示具体错误原因

### 3. 多语言支持（可选）
- 添加英文翻译（扩大受众）
- 使用 `chrome.i18n` API

### 4. 统计数据收集（可选）
- 使用 Google Analytics（需更新隐私政策）
- 或仅记录本地统计（无隐私问题）

---

## 资源链接

- [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
- [发布政策文档](https://developer.chrome.com/docs/webstore/program-policies/)
- [设计指南](https://developer.chrome.com/docs/webstore/images/)
- [隐私政策示例](https://www.privacypolicygenerator.info/)

---

需要我帮你：
1. 制作宣传图片？
2. 生成隐私政策页面？
3. 优化商店描述文案？
4. 打包上传文件？

告诉我，我立即开始！🚀
