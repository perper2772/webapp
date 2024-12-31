#!/bin/bash

# 拉取当前目录下的 git 仓库
echo "正在拉取当前仓库代码..."
if [ -d ".git" ]; then
  git pull
else
  echo "当前目录不是一个 git 仓库，跳过拉取。"
fi

# 进入 project 文件夹并拉取所有子目录中的 git 仓库
PROJECT_DIR="3.project"

if [ -d "$PROJECT_DIR" ]; then
  echo "正在拉取 $PROJECT_DIR 文件夹中的所有仓库..."
  
  # 遍历 project 文件夹下的所有子目录
  for dir in $(find "$PROJECT_DIR" -type d -name ".git"); do
    # 获取 .git 文件夹的父目录
    repo_dir=$(dirname "$dir")
    echo "进入仓库目录 $repo_dir 并拉取代码..."
    cd "$repo_dir"
    git pull
    cd - > /dev/null
  done

  echo "所有仓库拉取完毕。"
else
  echo "未找到 project 文件夹。"
fi
