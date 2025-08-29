# React + TypeScript + Webpack + Ant Design Mobile 项目

这是一个基于 React、TypeScript、Webpack 和 Ant Design Mobile 构建的移动应用示例项目。

## 项目结构

```
├── public/           # 静态资源文件
│   └── index.html    # HTML模板文件
├── src/              # 源代码目录
│   ├── App.tsx       # 主应用组件
│   └── index.tsx     # 应用入口文件
├── package.json      # 项目配置和依赖管理
├── tsconfig.json     # TypeScript配置文件
├── webpack.config.js # Webpack配置文件
├── README.md         # 项目说明文档
└── NodeJS_React_Project_Setup_Guide.md # 详细安装指南
```

## 环境要求

- Node.js (建议使用最新的 LTS 版本)
- npm (Node.js 包管理器)

## 安装依赖

在安装好 Node.js 后，打开命令行工具，导航到项目目录，然后运行以下命令安装依赖：

```bash
npm install
```

## 运行开发服务器

安装依赖后，可以通过以下命令启动本地开发服务器：

```bash
npm start
```

开发服务器启动后，可以通过浏览器访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 构建生产版本

当应用开发完成后，可以通过以下命令构建生产版本：

```bash
npm run build
```

构建完成后，生产版本的文件将生成在 `dist` 目录中，可以部署到服务器上。

## 主要功能

- 使用 React 函数式组件和 Hooks
- TypeScript 类型定义
- Webpack 配置开发和生产环境
- Ant Design Mobile 组件库的使用示例
- 响应式设计适配移动设备

## 技术栈

- React 18
- TypeScript
- Webpack 5
- Ant Design Mobile 5

## 注意事项

如果您在安装或运行过程中遇到问题，请参考 `NodeJS_React_Project_Setup_Guide.md` 文件中的详细指南。