---
lang: zh-CN
title: 基于 python 开发的电子商城网站
description: 基于 python 开发的电子商城网站基于python+django开发的宠物商店-宠物管理系统
---
# 基于 python 开发的电子商城网站
> 基于 python 开发的电子商城网站，平台采用 B/S 结构，后端采用主流的 Python 语言进行开发，前端采用主流的 Vue.js 进行开发。该系统是给师弟做的课程作业。同学们可以拿去自用。

整个平台包括前台和后台两个部分。

- 前台功能包括：首页、商品详情页、用户中心模块。
- 后台功能包括：总览、订单管理、商品管理、分类管理、标签管理、评论管理、用户管理、运营管理、日志管理、系统信息模块。

### 源码下载

https://github.com/geeeeeeeek/shop

### 演示地址

前台地址： http://shop.gitapp.cn

后台地址： http://shop.gitapp.cn/admin

后台管理帐号：

用户名：admin123
密码：admin123

### 代码结构

- server 目录是后端代码
- web 目录是前端代码

### 部署运行

#### 后端运行步骤

(1) 安装 python 3.8

(2) 安装依赖。进入 server 目录下，执行 pip install -r requirements.txt

(3) 安装 mysql 5.7 数据库，并创建数据库，命名为 shop ，创建 SQL 如下：
```
CREATE DATABASE IF NOT EXISTS shop DEFAULT CHARSET utf8 COLLATE utf8_general_ci
```
(4) 恢复 shop.sql 数据。在 mysql 下依次执行如下命令：

```
mysql> use shop;
mysql> source D:/xxx/xxx/shop.sql;
```

(5) 启动 django 服务。在 server 目录下执行：
```
python manage.py runserver
```

#### 前端运行步骤

(1) 安装 node 16.14

(2) 进入 web 目录下，安装依赖，执行:
```
npm install 
```
(3) 运行项目
```
npm run serve
```


### 界面预览

后台页面


### 技术咨询


微信：lengqin1024


