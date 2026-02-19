---
lang: zh-CN
title: Ubuntu 18上安装Node.js 16的步骤
description: Ubuntu 18上安装Node.js 16的步骤
---

# Ubuntu 18上安装Node.js 16的步骤

> 以下是在Ubuntu 18上安装Node.js 16的简单教程：

1. 添加Node.js的PPA存储库：
   打开终端，执行以下命令以添加Node.js的PPA存储库：
   ```
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   ```

2. 安装Node.js：
   执行以下命令以安装Node.js：
   ```
   sudo apt install -y nodejs
   ```

3. 验证安装：
   输入以下命令以检查Node.js和npm（Node Package Manager）的版本：
   ```
   node -v
   npm -v
   ```

   如果显示了正确的版本号，则表示安装成功。

现在，您已经成功安装了Node.js 16。您可以在终端中使用`node`命令执行JavaScript代码，并使用`npm`安装和管理相关的包和依赖项。
