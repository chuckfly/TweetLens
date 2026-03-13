#!/bin/bash

echo "================================"
echo "  TweetLens 快速开始脚本"
echo "================================"
echo ""

# 检查是否在正确目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未安装 Node.js"
    echo "请访问 https://nodejs.org 安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo "✅ npm 版本: $(npm -v)"
echo ""

# 安装依赖（如果需要）
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖中..."
    npm install
    echo ""
fi

# 构建项目
echo "🔨 构建项目中..."
npm run build

if [ $? -eq 0 ]; then
    echo ""
    echo "================================"
    echo "  ✅ 构建成功！"
    echo "================================"
    echo ""
    echo "下一步操作："
    echo ""
    echo "1. 打开 Chrome 浏览器"
    echo "2. 访问 chrome://extensions/"
    echo "3. 开启「开发者模式」"
    echo "4. 点击「加载已解压的扩展程序」"
    echo "5. 选择此项目的 dist 目录:"
    echo "   $(pwd)/dist"
    echo ""
    echo "6. 配置 API:"
    echo "   - 点击插件图标 → 设置"
    echo "   - 填入 Gemini API Key"
    echo "   - 测试连接后保存"
    echo ""
    echo "7. 访问 x.com 测试！"
    echo ""
    echo "📖 查看 USAGE.md 了解详细使用说明"
    echo "📚 查看 docs/README.md 了解公开文档与归档约定"
    echo ""
else
    echo ""
    echo "❌ 构建失败"
    echo "请检查错误信息并修复"
    exit 1
fi
