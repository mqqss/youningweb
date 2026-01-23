# Repository Guidelines

## 项目结构与模块组织
本项目为 Astro 静态站点。核心代码位于 `src/`：页面路由在 `src/pages/`，布局在 `src/layouts/`，可复用组件在 `src/components/`。内容采用 Astro Content Collections，文章与项目在 `src/content/posts/`、`src/content/projects/`，阅读清单为 `src/data/reading.json`。全局样式在 `src/styles/global.css`，构建产物输出到 `dist/`。

## 构建、测试与开发命令
- `npm install`：安装依赖。
- `npm run dev` 或 `npm start`：启动本地开发服务器（默认端口 4321）。
- `npm run build`：生成生产静态文件到 `dist/`。
- `npm run preview`：本地预览构建结果。
- `npx astro check`：类型与内容集合校验（无单独测试脚本时的最低质量门槛）。

## 编码风格与命名约定
- 缩进：遵循现有代码，Astro/TS/JS 采用 2 空格缩进。
- 字符串：优先使用单引号（见 `src/pages/*.astro`）。
- 命名：内容文件使用小写+连字符（如 `my-article.md`）。
- 内容 Frontmatter：日期格式 `YYYY.MM.DD`，`draft: true` 表示草稿；标签使用小写与连字符。
- 样式：使用 Tailwind CSS v4；避免随意改动已存在的类名结构。

## 测试指南
当前仓库未配置专用测试框架与覆盖率门槛。变更后至少运行 `npx astro check`，并在关键页面手动验证主要路由与内容渲染（如 `/`, `/articles`, `/projects`）。如后续引入测试框架，请在本文件补充命名规则与执行命令。

## 提交与 Pull Request 指南
Git 提交信息简短、动词开头并明确范围。PR 请包含：
- 变更摘要与影响范围
- 相关页面或路由列表
- 若涉及 UI 调整，附截图或录屏

## 内容与配置提示
内容改动优先通过 `src/content/*` 与 `src/data/reading.json` 完成，避免在页面中硬编码。新增页面请遵循现有路由结构与布局模式。
