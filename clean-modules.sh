#!/bin/bash

echo "🔍 正在查找并删除 node_modules 文件夹..."

find . -type d -name "node_modules" -prune -exec rm -rf '{}' +

echo "✅ 删除完成"
