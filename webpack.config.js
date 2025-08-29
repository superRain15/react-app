const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const { WebpackManifestPlugin } = require('webpack-manifest-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const SpeedMeasurePlugin = require('speed-measure-webpack-plugin');

// 性能测量插件
const smp = new SpeedMeasurePlugin();

module.exports = smp.wrap({
    // 性能优化: 启用持久化缓存
    cache: { type: 'filesystem', buildDependencies: { config: [__filename] } },
    // 配置sourcemap，开发环境提供完整源代码映射
    devtool: process.env.NODE_ENV === 'production' ? false : 'source-map',
  entry: './src/index.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].[contenthash].bundle.js',
    chunkFilename: '[name].[contenthash].bundle.js',
    clean: true,
    publicPath: '/'
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js', '.jsx']
  },
  // 性能优化: 减少未使用的代码
    optimization: {
      usedExports: true,
      splitChunks: {
        chunks: 'all', // 对所有类型的chunk进行分割
        minSize: 10000, // 减小最小chunk大小
        minRemainingSize: 0,
        minChunks: 1,
        maxAsyncRequests: 30,
        maxInitialRequests: 30,
        enforceSizeThreshold: 50000,
        cacheGroups: {
          vendors: {
            test: /[\/]node_modules[\/]/,
            priority: -10,
            reuseExistingChunk: true,
            name(module) {
              // 提取第三方库的名称作为chunk名
              const packageName = module.context.match(/[\/]node_modules[\/](.*?)([\/]|$)/)[1];
              return `npm.${packageName.replace('@', '')}`;
            },
          },
          default: {
            minChunks: 2,
            priority: -20,
            reuseExistingChunk: true
          },
          // 提取公共CSS
          styles: {
            name: 'styles',
            test: /\.css$/,
            chunks: 'all',
            enforce: true
          }
        }
      },
      // 仅在生产环境下启用最小化
      minimize: process.env.NODE_ENV === 'production',
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            compress: {
              drop_console: process.env.NODE_ENV === 'production', // 生产环境下移除console.log
            },
          },
        }),
        // 添加CSS压缩器
        new CssMinimizerPlugin()
      ],
    },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          options: {
            transpileOnly: false, // 确保完全类型检查
            compilerOptions: {
              sourceMap: true // 在compilerOptions中启用sourceMap
            }
          }
        }
      },
      {
        test: /\.css$/,
        use: [
          process.env.NODE_ENV === 'production' ? MiniCssExtractPlugin.loader : 'style-loader',
          'css-loader'
        ]
      }
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
      title: 'React + TypeScript + Ant Design Mobile App',
      minify: process.env.NODE_ENV === 'production' && {
        removeComments: true,
        collapseWhitespace: true,
        removeRedundantAttributes: true,
        useShortDoctype: true,
        removeEmptyAttributes: true,
        removeStyleLinkTypeAttributes: true,
        keepClosingSlash: true,
        minifyJS: true,
        minifyCSS: true,
        minifyURLs: true,
      },
      // 只在首页预加载关键资源
      preload: {
        include: 'initial',
        fileWhitelist: [/\.css$/, /\.js$/],
      },
      // 对其他页面使用prefetch，在首页加载完成后预加载
      prefetch: {
        include: 'asyncChunks',
      },
    }),
    // 生成manifest文件，用于生成资源清单文件，帮助追踪项目中所有静态资源的映射关系
    // 生产环境下提取CSS到单独文件
    ...(process.env.NODE_ENV === 'production' ? [
      new MiniCssExtractPlugin({
        filename: '[name].[contenthash].css',
        chunkFilename: '[id].[contenthash].css',
      })
    ] : []),
    new WebpackManifestPlugin({
      fileName: 'asset-manifest.json',
      publicPath: '/',
      generate: (seed, files, entrypoints) => {
        const manifestFiles = files.reduce((manifest, file) => {
          manifest[file.name] = file.path;
          return manifest;
        }, seed);
        const entrypointFiles = entrypoints.main.filter(
          fileName => !fileName.endsWith('.map')
        );

        return {
          files: manifestFiles,
          entrypoints: entrypointFiles,
        };
      },
    }),
    // 添加构建进度插件
    new (require('progress-webpack-plugin'))()
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'public')
    },
    compress: true,
    port: 3005,
    hot: true
  },
  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development'
});