# 🎨 个人博客 - Astro + Markdown 版本

这是一个基于 Astro 构建的极简主义个人博客/作品集网站，使用 Markdown 文件来管理内容。项目采用纯前端架构，无后端依赖，支持完整的 TypeScript 类型安全。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
# 或
npm start
```

访问 http://localhost:4321 查看网站。

### 生产构建
```bash
npm run build
npm run preview  # 预览构建结果
```

## 📁 项目结构

```
youningweb/
├── src/
│   ├── components/              # 📦 Astro 组件
│   │   ├── Header.astro         # 导航栏（带滚动效果）
│   │   ├── Hero.astro           # 首页英雄区域
│   │   ├── ListSection.astro    # 通用列表区块
│   │   ├── ListItem.astro       # 列表项（支持多种数据格式）
│   │   ├── About.astro          # 关于页面
│   │   ├── Footer.astro         # 页脚
│   │   └── Icons.astro          # SVG 图标
│   │
│   ├── content/                 # 📝 内容集合（核心！）
│   │   ├── config.ts            # 内容配置 & Schema
│   │   ├── posts/               # 文章 Markdown 文件
│   │   │   ├── minimalism.md
│   │   │   ├── rsc-guide.md
│   │   │   ├── kyoto.md
│   │   │   └── typography.md
│   │   └── projects/            # 项目 Markdown 文件
│   │       ├── zenfocus.md
│   │       ├── mono-theme.md
│   │       └── indie-news.md
│   │
│   ├── data/                    # 数据文件
│   │   └── reading.json         # 阅读清单
│   │
│   ├── layouts/                 # 布局组件
│   │   └── BaseLayout.astro     # 基础布局（包含 Tailwind）
│   │
│   ├── pages/                   # 页面路由
│   │   ├── index.astro          # 首页（自动获取内容）
│   │   ├── article/             # 文章详情
│   │   │   └── [id].astro       # 动态路由
│   │   └── project/             # 项目详情
│   │       └── [id].astro       # 动态路由
│   │
│   └── styles/                  # 样式
│       └── global.css           # Tailwind v4 配置
│
├── astro.config.mjs             # Astro 配置
├── package.json                 # 依赖 & 脚本
├── tsconfig.json                # TypeScript 配置
└── README.md                    # 本文件
```

## 📝 内容管理指南

### 1. 添加新文章

**步骤：**
1. 在 `src/content/posts/` 创建新文件，例如：`my-article.md`
2. 添加 Frontmatter 头部
3. 写入内容

**文章模板：**
```markdown
---
title: "文章标题"
description: "文章描述"
date: "2024.12.23"
category: "Technology"
tags: ["React", "Astro"]
draft: false  # true = 草稿，不发布
---

## 文章正文

这里是文章内容，支持 **Markdown** 语法。

### 子标题

- 观点 1
- 观点 2

**加粗** 和 *斜体* 都支持。
```

### 2. 添加新项目

**步骤：**
1. 在 `src/content/projects/` 创建新文件，例如：`my-project.md`
2. 添加 Frontmatter 头部
3. 写入项目描述

**项目模板：**
```markdown
---
title: "项目名称"
description: "项目描述"
role: "Designer & Developer"
date: "2023 - Present"
tags: ["React", "TypeScript"]
draft: false
---

## 项目详情

这里是项目描述内容。

### 技术栈

- React
- TypeScript
- Tailwind CSS
```

### 3. 更新阅读清单

编辑 `src/data/reading.json`：
```json
[
  {
    "id": "unique-id",
    "year": "2024",
    "title": "《书名》",
    "description": "作者名",
    "link": "https://example.com"
  }
]
```

## 🎨 设计系统

### 颜色系统
- **背景**: `#F9F8F4` (米白)
- **文字**: `#1a1a1a` (深灰)
- **次要文字**: `#555555`
- **边框**: `#E5E5E5`

### 字体系统
- **主字体**: Noto Serif SC (衬线体)
- **字重**: 200-900

### Tailwind 配置
项目使用 **Tailwind CSS v4**，配置在 `src/styles/global.css`：
```css
@import "tailwindcss";
@theme {
  --font-serif: "Noto Serif SC", serif;
  --color-paper: #F9F8F4;
  --color-ink: #1a1a1a;
}
```

## 🔧 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| **Astro** | 5.1.0 | 静态站点生成器 |
| **Tailwind CSS** | 4.1.18 | 样式框架 |
| **TypeScript** | 5.9.3 | 类型安全 |
| **Astro Content Collections** | 内置 | Markdown 管理 |

### 开发工具
- `@astrojs/check` - Astro 类型检查
- `@types/node` - Node.js 类型定义

## ✨ 核心特性

### 🎯 内容管理
- ✅ **Markdown 原生支持** - 直接编辑 `.md` 文件
- ✅ **Astro Content Collections** - 类型安全的内容管理
- ✅ **草稿模式** - `draft: true` 暂不发布
- ✅ **自动路由** - 文件名即 URL

### 🎨 前端特性
- ✅ **纯前端架构** - 无后端依赖
- ✅ **响应式设计** - 移动端友好
- ✅ **平滑滚动** - 优雅的滚动体验
- ✅ **滚动效果** - 导航栏动态样式
- ✅ **TypeScript** - 完整类型安全

### 🚀 性能优化
- ✅ **静态生成** - 极快的加载速度
- ✅ **无运行时依赖** - 纯 HTML/CSS/JS
- ✅ **Vite 集成** - 快速热重载

## 🛠️ 工作流程

### 开发流程
```bash
# 1. 启动开发服务器
npm run dev

# 2. 创建内容文件
touch src/content/posts/new-article.md

# 3. 编辑内容
# 保存后自动刷新

# 4. 查看结果
# 访问 http://localhost:4321
```

### 内容更新流程
1. **创建文件** → `src/content/posts/文件名.md`
2. **添加头部** → Frontmatter (title, date, tags...)
3. **写入内容** → Markdown 格式
4. **自动路由** → `/article/文件名`

### 部署流程
```bash
npm run build
# dist/ 目录包含所有静态文件
# 可部署到：Vercel, Netlify, GitHub Pages 等
```

## 📊 数据流

```
Markdown 文件 → Content Collection → 页面组件 → 静态 HTML
     ↓              ↓                    ↓
  src/content/   astro:content       src/pages/
  *.md           getCollection()     *.astro
```

## 🎯 文件命名规则

| 类型 | 文件位置 | URL 路径 | Frontmatter |
|------|----------|----------|-------------|
| **文章** | `src/content/posts/文件名.md` | `/article/文件名` | title, date, category, tags |
| **项目** | `src/content/projects/文件名.md` | `/project/文件名` | title, role, date, tags |
| **阅读** | `src/data/reading.json` | 首页显示 | id, year, title, link |

## 📝 Markdown 语法参考

| 语法 | 示例 | 效果 |
|------|------|------|
| 标题 | `# H1` | 大标题 |
| 加粗 | `**粗体**` | **粗体** |
| 斜体 | `*斜体*` | *斜体* |
| 列表 | `- 项目` | • 项目 |
| 链接 | `[文本](url)` | [文本](url) |
| 代码 | `` `code` `` | `code` |
| 引用 | `> 引用` | > 引用 |

## 💡 最佳实践

### 内容管理
- 📅 **日期格式**: `YYYY.MM.DD` (例如: `2024.12.23`)
- 🏷️ **标签规范**: 小写字母，多个单词用连字符
- 📁 **文件名**: 使用英文小写和连字符 (例如: `my-article.md`)
- 🚫 **草稿模式**: 开发中设置 `draft: true`

### 性能优化
- ⚡ **图片优化**: 使用适当的尺寸和格式
- 🔗 **链接检查**: 确保所有链接有效
- 🎨 **样式保持**: 不要修改 Tailwind 类名

### 代码质量
- ✅ **类型安全**: 所有组件都有完整类型
- 📝 **注释**: 复杂逻辑添加注释
- 🎯 **一致性**: 遵循现有代码风格

## 🚢 部署指南

### 构建命令
```bash
npm run build
```

### 部署目标
- **Vercel**: 连接 Git 仓库，自动部署
- **Netlify**: 拖拽 `dist/` 目录或连接 Git
- **GitHub Pages**: 推送到 `gh-pages` 分支
- **Cloudflare Pages**: 连接 Git 仓库

### 环境变量
无需配置环境变量，纯静态部署。

## 🔍 故障排除

### 常见问题

**Q: 样式没有生效？**
A: 检查 `src/layouts/BaseLayout.astro` 是否导入了 `src/styles/global.css`

**Q: 内容没有显示？**
A: 确认：
1. 文件在正确的目录 (`src/content/posts/` 或 `src/content/projects/`)
2. Frontmatter 格式正确
3. `draft: false` 或未设置

**Q: 路由 404？**
A: 检查文件名是否正确，URL 路径会移除文件扩展名

**Q: 类型检查报错？**
A: 运行 `npx astro check` 查看详细错误信息

### 获取帮助
- 查看 Astro 官方文档: https://docs.astro.build
- 查看 Tailwind CSS 文档: https://tailwindcss.com/docs

---

**项目状态**: ✅ 类型安全通过 | ✅ 所有功能正常 | 🚀 准备部署