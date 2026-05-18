#!/bin/bash
# Vercel 一键部署脚本
# 用法: 在终端执行 bash deploy.sh  (或双击此文件)

set -e
cd "$(dirname "$0")"

echo "🔍 检查 Vercel CLI..."
if ! command -v vercel &> /dev/null; then
  echo "📦 未安装，正在安装 Vercel CLI..."
  if ! command -v npm &> /dev/null; then
    echo "❌ 未检测到 npm。请先安装 Node.js: https://nodejs.org/"
    exit 1
  fi
  npm install -g vercel
fi

echo "🚀 部署中..."
vercel --prod --yes

echo ""
echo "✅ 部署完成！URL 见上方输出。"
echo "💡 之后每次更新数据，重新执行: bash deploy.sh"
