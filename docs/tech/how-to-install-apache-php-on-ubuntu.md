---
lang: zh-CN 
title: ubuntu 18.04安装Apache2、PHP和MySQL教程 
description: ubuntu安装Apache2、PHP和MySQL的基本教程
---

# 在ubuntu18.04安装Apache2、PHP和MySQL

> 以下是安装Apache2、PHP和MySQL的基本教程：

1. 安装Apache2： 在终端中输入以下命令安装Apache2：
   ```
   sudo apt update
   sudo apt install apache2
   ```

2. 安装PHP： 输入以下命令安装PHP及相关的扩展：
   ```
   sudo apt install php libapache2-mod-php php-mysql
   ```

3. 安装MySQL： 输入以下命令安装MySQL数据库服务器：
   ```
   sudo apt install mysql-server
   ```
   安装过程中可设置MySQL root用户的密码。

4. 配置Apache2与PHP： 打开终端，输入以下命令启用PHP模块并重新启动Apache2服务：
   ```
   sudo a2enmod php
   sudo service apache2 restart
   ```

5. 测试安装： 在网页浏览器中输入 `http://localhost/` ，如果能够看到Apache2默认页面，则表示Apache2和PHP安装成功。

6. 配置MySQL数据库： 输入以下命令以安全的方式设置MySQL root用户的密码并进行基本配置：
   ```
   sudo mysql_secure_installation
   ```
   按照提示进行设置。

现在您已经成功安装了Apache2、PHP和MySQL。您可以在本地访问 `http://localhost/` 来运行和测试您的PHP应用程序。
