# Node.js 与 React 项目搭建指南

由于当前环境中未检测到 Node.js 已安装，以下是详细的手动安装步骤和项目创建指南。

## 第一部分：安装 Node.js

### 步骤 1：下载 Node.js

1. 打开浏览器，访问 Node.js 官方网站：[https://nodejs.org](https://nodejs.org)
2. 在首页下载最新的 LTS 版本（长期支持版），这是最稳定的版本
3. 根据你的操作系统选择对应的安装包（Windows 平台请选择 .msi 或 .exe 格式）

### 步骤 2：安装 Node.js

1. 双击下载的安装包，启动安装向导
2. 按照向导提示完成安装（建议使用默认设置）
3. 特别注意：在安装过程中，请确保勾选 "Add to PATH" 选项，这样可以在命令行中直接使用 node 和 npm 命令

### 步骤 3：验证安装

1. 安装完成后，关闭所有已打开的命令提示符或终端窗口
2. 重新打开一个新的命令提示符或 PowerShell 窗口
3. 运行以下命令验证安装是否成功：
   
   ```bash
   node -v
   ```
   
   如果安装成功，将显示 Node.js 的版本号，例如：`v18.16.0`

4. 同样验证 npm（Node.js 包管理器）是否安装成功：
   
   ```bash
   npm -v
   ```
   
   如果安装成功，将显示 npm 的版本号，例如：`9.5.1`

## 第二部分：创建 React+TS+Webpack+Antdesign Mobile 项目

当你成功安装 Node.js 后，可以按照以下步骤创建项目。

### 步骤 1：初始化项目

1. 打开命令提示符或 PowerShell，导航到你想要创建项目的目录：
   
   ```bash
   cd e:\work\workspace\demo
   ```

2. 使用 npm 创建一个新的项目：
   
   ```bash
   npm init -y
   ```
   
   这将在当前目录创建一个 `package.json` 文件，用于管理项目的依赖。

### 步骤 2：安装必要的依赖

运行以下命令安装项目所需的核心依赖：

```bash
# 安装 React 和 React DOM
npm install react react-dom

# 安装 TypeScript 相关依赖
npm install --save-dev typescript @types/react @types/react-dom

# 安装 Webpack 相关依赖
npm install --save-dev webpack webpack-cli webpack-dev-server html-webpack-plugin ts-loader css-loader style-loader

# 安装 Ant Design Mobile
npm install antd-mobile
```

### 步骤 3：创建项目配置文件

1. 创建 TypeScript 配置文件 `tsconfig.json`：
   
   ```json
   {
     "compilerOptions": {
       "target": "ES5",
       "module": "ESNext",
       "moduleResolution": "node",
       "jsx": "react-jsx",
       "strict": true,
       "esModuleInterop": true,
       "skipLibCheck": true,
       "forceConsistentCasingInFileNames": true
     },
     "include": ["src"],
     "exclude": ["node_modules"]
   }
   ```

2. 创建 Webpack 配置文件 `webpack.config.js`：
   
   ```javascript
   const path = require('path');
   const HtmlWebpackPlugin = require('html-webpack-plugin');

   module.exports = {
     entry: './src/index.tsx',
     output: {
       path: path.resolve(__dirname, 'dist'),
       filename: 'bundle.js',
       clean: true
     },
     resolve: {
       extensions: ['.tsx', '.ts', '.js', '.jsx']
     },
     module: {
       rules: [
         {
           test: /\.(ts|tsx)$/,
           exclude: /node_modules/,
           use: 'ts-loader'
         },
         {
           test: /\.css$/,
           use: ['style-loader', 'css-loader']
         }
       ]
     },
     plugins: [
       new HtmlWebpackPlugin({
         template: './public/index.html',
         title: 'React + TypeScript + Ant Design Mobile App'
       })
     ],
     devServer: {
       static: {
         directory: path.join(__dirname, 'public')
       },
       compress: true,
       port: 3000,
       hot: true
     },
     mode: process.env.NODE_ENV === 'production' ? 'production' : 'development'
   };
   ```

### 步骤 4：创建项目文件结构

1. 创建以下目录结构：
   
   ```
   demo/
   ├── public/
   │   └── index.html
   ├── src/
   │   ├── App.tsx
   │   └── index.tsx
   ├── package.json
   ├── tsconfig.json
   └── webpack.config.js
   ```

2. 创建 HTML 模板文件 `public/index.html`：
   
   ```html
   <!DOCTYPE html>
   <html lang="zh-CN">
   <head>
     <meta charset="UTF-8">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>React + TypeScript + Ant Design Mobile App</title>
   </head>
   <body>
     <div id="root"></div>
   </body>
   </html>
   ```

3. 创建入口文件 `src/index.tsx`：
   
   ```tsx
   import React from 'react';
   import ReactDOM from 'react-dom/client';
   import App from './App';

   const root = ReactDOM.createRoot(
     document.getElementById('root') as HTMLElement
   );

   root.render(
     <React.StrictMode>
       <App />
     </React.StrictMode>
   );
   ```

4. 创建主应用组件 `src/App.tsx`：
   
   ```tsx
   import React from 'react';
   import { Button, Card, Typography } from 'antd-mobile';
   import type { FC } from 'react';

   const { Title } = Typography;

   const App: FC = () => {
     return (
       <div style={{ padding: '20px' }}>
         <Card>
           <Title level={4}>React + TypeScript + Ant Design Mobile 项目</Title>
           <p>欢迎使用 Ant Design Mobile 组件库！</p>
           <Button color="primary" size="large" style={{ marginTop: '10px' }}>
             点击我
           </Button>
         </Card>
       </div>
     );
   };

   export default App;
   ```

### 步骤 5：配置 npm 脚本

在 `package.json` 文件中添加以下脚本：

```json
{
  "scripts": {
    "start": "webpack serve --mode development",
    "build": "webpack --mode production",
    "test": "echo \"No test specified\" && exit 0"
  }
}
```

### 步骤 6：运行项目

1. 启动开发服务器：
   
   ```bash
   npm start
   ```
   
   这将启动一个本地开发服务器，你可以通过浏览器访问 [http://localhost:3000](http://localhost:3000) 查看你的应用。

2. 构建生产版本：
   
   ```bash
   npm run build
   ```
   
   这将在 `dist` 目录中生成优化后的生产版本文件。

## 常见问题解决

1. **npm 命令无法识别**：确保 Node.js 已正确安装并添加到系统 PATH 环境变量中
2. **依赖安装失败**：尝试使用管理员权限运行命令提示符或 PowerShell
3. **TypeScript 编译错误**：检查代码中的语法错误，确保类型定义正确

## 进一步学习资源

- [React 官方文档](https://zh-hans.react.dev/)
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)
- [Webpack 官方文档](https://webpack.js.org/)
- [Ant Design Mobile 官方文档](https://mobile.ant.design/zh)

祝你开发愉快！