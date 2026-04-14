# LTCD

一个面向 **LeetCode Hot100** 的本地刷题笔记应用。
支持题库浏览、单题详情、笔记自动初始化、结构化编辑，以及将内容持久化为本地 Markdown 文件。

## Features

- Hot100 题库列表浏览
- 单题详情页查看与编辑
- 首次访问自动创建题目笔记
- 结构化编辑题解内容
  - 原题
  - 题目理解
  - 思路
  - 要点
  - 复杂度
  - 易错点
  - 复盘
- C++ / Python 代码编辑
- 保存回本地 Markdown 文件
- 提供 `release` 目录，支持开箱即用分发

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite + React Router 7
- **Backend:** Express 5 + TypeScript
- **Storage:** Local Markdown files + JSON catalog

## Project Structure

```txt
ltcd/
├─ app/
│  ├─ client/                # 前端应用
│  ├─ server/                # 后端服务
│  └─ shared/                # 前后端共享类型
├─ data/
│  └─ hot100.json            # Hot100 基础题库数据
├─ notes/
│  └─ problems/              # 题目笔记 Markdown
├─ templates/                # 笔记与代码模板
├─ release/                  # 发布目录
├─ 算法.md
└─ README.md
```

## How It Works

- 题库列表接口由 `app/server/src/routes/problems.ts:6` 提供。
- 单题读取 / 初始化 / 保存接口由 `app/server/src/routes/notes.ts:10` 提供。
- 服务启动时暴露健康检查接口 `GET /api/health`，实现位于 `app/server/src/index.ts:17`。
- 笔记文件路径解析逻辑位于 `app/server/src/utils/path.ts:3`。

题目笔记最终保存在：

```txt
notes/problems/<slug>.md
```

这意味着数据完全本地化、可备份、可直接用编辑器查看和修改。

## Local Development

### Requirements

- Node.js 18+
- npm

### Install Dependencies

```bash
npm install --prefix app/client
npm install --prefix app/server
```

### Build

```bash
npm --prefix app/client run build
npm --prefix app/server run build
```

### Start

```bash
npm --prefix app/server run start
```

默认启动地址：

```txt
http://localhost:3001
```

## Release Usage

仓库中提供了 `release` 目录，用于直接分发给其他用户。

在 Windows 环境下，进入 `release` 目录后双击：

```txt
启动 LTCD.bat
```

该脚本会：
1. 检查服务状态
2. 构建前端
3. 构建后端
4. 启动服务并自动打开浏览器

启动脚本位置：`release/启动 LTCD.bat:0`

## Current Scope

当前版本聚焦第一阶段 MVP：

- Hot100 题库浏览
- 单题笔记创建与编辑
- Markdown 本地读写闭环

后续可扩展方向：

- 搜索 / 筛选
- 复习计划
- 错题统计
- 专题页
- 从 `算法.md` 自动导入专题

## Repository Recommendation

建议提交到 GitHub 的内容：

- `app/`
- `data/`
- `notes/`
- `templates/`
- `release/`
- `README.md`
- `算法.md`

建议忽略：

- `node_modules/`
- `dist/`
- 临时目录
- 本地 IDE 配置

## License

暂未添加 License。
如果计划公开发布，建议补充 `MIT` 或 `Apache-2.0`。
