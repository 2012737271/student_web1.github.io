# 学生管理系统数据库设计文档

## 数据库概述

本系统使用 JSON Server 作为后端 REST API，数据存储在 `db.json` 文件中。

## 数据表结构

### 1. users (用户表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "1" |
| username | string | 用户名 | "admin" |
| password | string | 密码(加密存储) | "admin123" |
| role | string | 角色: admin/teacher/student | "admin" |
| name | string | 姓名 | "系统管理员" |
| email | string | 邮箱 | "admin@school.edu.cn" |
| phone | string | 手机号 | "13800000000" |
| avatar | string | 头像URL | "https://..." |
| status | string | 状态: active/inactive | "active" |
| createdAt | string | 创建时间 | "2024-01-01" |

### 2. students (学生表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "s1" |
| name | string | 姓名 | "李晓明" |
| studentId | string | 学号 | "2024001" |
| gender | string | 性别: male/female | "male" |
| birthday | string | 出生日期 | "2005-03-15" |
| phone | string | 手机号 | "13800138001" |
| email | string | 邮箱 | "lixiaoming@..." |
| major | string | 专业 | "计算机科学与技术" |
| class | string | 班级 | "计科2401" |
| grade | number | 年级 | 2024 |
| address | string | 家庭住址 | "北京市海淀区" |
| status | string | 状态: active/inactive/graduated | "active" |
| avatar | string | 头像URL | "https://..." |
| createdAt | string | 创建时间 | "2024-09-01" |

### 3. teachers (教师表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "t1" |
| name | string | 姓名 | "张伟强" |
| teacherId | string | 工号 | "T001" |
| gender | string | 性别: male/female | "male" |
| phone | string | 手机号 | "13900139001" |
| email | string | 邮箱 | "zhangweiqiang@..." |
| department | string | 部门 | "计算机学院" |
| title | string | 职称 | "教授" |
| status | string | 状态: active/inactive/retired | "active" |
| avatar | string | 头像URL | "https://..." |
| createdAt | string | 创建时间 | "2020-08-01" |

### 4. courses (课程表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "c1" |
| name | string | 课程名称 | "数据结构" |
| code | string | 课程编码 | "CS101" |
| credit | number | 学分 | 4 |
| teacherId | string | 授课教师ID | "t1" |
| teacher | string | 授课教师姓名 | "张伟强" |
| department | string | 开课学院 | "计算机学院" |
| semester | string | 学期 | "2024-2025-1" |
| maxStudents | number | 最大学生数 | 60 |
| currentStudents | number | 当前已选 | 45 |
| status | string | 状态: open/closed/full | "open" |
| description | string | 课程描述 | "学习基本的数据结构..." |
| createdAt | string | 创建时间 | "2024-07-01" |

### 5. scores (成绩表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "sc1" |
| studentId | string | 学生ID | "s1" |
| courseId | string | 课程ID | "c1" |
| score | number | 成绩 | 92 |
| semester | string | 学期 | "2024-2025-1" |
| createdAt | string | 创建时间 | "2025-01-15" |

### 6. activities (活动日志表)

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| id | string | 主键 | "a1" |
| title | string | 活动标题 | "新学生注册" |
| type | string | 活动类型 | "student" |
| description | string | 活动描述 | "新学生李晓明完成注册" |
| createdAt | string | 创建时间 | "2025-03-13 10:00:00" |

## API 接口列表

### 用户认证
- `POST /users/login` - 用户登录
- `POST /users/logout` - 用户登出
- `GET /users/:id` - 获取用户信息
- `PATCH /users/:id` - 更新用户信息

### 学生管理
- `GET /students` - 获取学生列表
- `GET /students/:id` - 获取学生详情
- `POST /students` - 添加学生
- `PATCH /students/:id` - 更新学生
- `DELETE /students/:id` - 删除学生

### 教师管理
- `GET /teachers` - 获取教师列表
- `GET /teachers/:id` - 获取教师详情
- `POST /teachers` - 添加教师
- `PATCH /teachers/:id` - 更新教师
- `DELETE /teachers/:id` - 删除教师

### 课程管理
- `GET /courses` - 获取课程列表
- `GET /courses/:id` - 获取课程详情
- `POST /courses` - 添加课程
- `PATCH /courses/:id` - 更新课程
- `DELETE /courses/:id` - 删除课程

### 成绩管理
- `GET /scores` - 获取成绩列表
- `POST /scores` - 录入成绩
- `PATCH /scores/:id` - 更新成绩

### 统计
- `GET /stats` - 获取统计数据

## 启动方式

```bash
# 安装依赖
npm install

# 启动后端API服务器
npm run server

# 启动前端开发服务器
npm run dev

# 或者同时启动前后端
npm start
```

后端服务器运行在 http://localhost:3000
前端运行在 http://localhost:5173
