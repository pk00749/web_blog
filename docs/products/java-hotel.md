---
lang: zh-CN
title: 基于Java的酒店客房预订系统设计与实现
description: 该系统是基于Java的酒店客房预订系统设计与实现。是给师弟开发的毕业设计。现将源代码开放出来，感兴趣的同学可以下载。
---

# 基于Java的酒店客房预订系统设计与实现

>  该系统是基于Java的酒店客房预订系统设计与实现。是给师弟开发的毕业设计。现将源代码开放出来，感兴趣的同学可以下载。

### 演示地址

前台地址：  [http://hotel.gitapp.cn](http://hotel.gitapp.cn)

后台地址： http://hotel.gitapp.cn/admin

后台管理帐号：

用户名：admin123
密码：admin123

### 源码地址
https://github.com/geeeeeeeek/java_hotel

### 功能介绍

平台采用B/S结构，后端采用主流的Springboot框架进行开发，前端采用主流的Vue.js进行开发。

整个平台包括前台和后台两个部分。

- 前台功能包括：首页、房间详情页、订单、用户中心模块。
- 后台功能包括：总览、订单管理、房间管理、分类管理、标签管理、评论管理、用户管理、运营管理、日志管理、系统信息模块。

### 适合人群

大学生、系统设计人员、课程作业、毕业设计



### 代码结构

- server目录是后端代码
- web目录是前端代码

### 部署运行

#### 后端运行步骤

(1) 下载代码后，使用IntelliJ IDEA打开server目录

(2) 配置application.yml文件，配置数据库和upload根目录

(3) 安装mysql 5.7数据库，并创建数据库，创建SQL如下：
```
CREATE DATABASE IF NOT EXISTS xxx DEFAULT CHARSET utf8 COLLATE utf8_general_ci
```
(4) 恢复sql数据。在mysql下依次执行如下命令：

```
mysql> use xxx;
mysql> source D:/xxx/xxx/xxx.sql;
```

(5) 启动后端服务：点击IDEA顶部run按钮


#### 前端运行步骤

(1) 安装node 16.14

(2) cmd进入web目录下，安装依赖，执行:
```
npm install 
```
(3) 运行项目
```
npm run dev
```


### 技术咨询


微信：lengqin1024



