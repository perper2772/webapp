#!/bin/bash

echo "🔍 正在查找 node_modules 文件夹..."

# 查找所有 node_modules 目录
dirs=$(find . -type d -name "node_modules" -prune)


echo  $dirs


