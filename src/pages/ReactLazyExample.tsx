import React, { lazy, Suspense } from 'react';
import { Button, Card, Skeleton } from 'antd-mobile';
import type { FC } from 'react';

// 使用 React.lazy 懒加载组件
// 注意：这种导入方式需要使用动态导入语法，并且只能在函数组件的外部使用
const LazyLoadedComponent = lazy(() => import('./Home'));

// 可以指定加载时显示的组件
const LoadingComponent: FC = () => (
  <Card style={{ padding: '20px', textAlign: 'center' }}>
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          {/* Ant Design Mobile 的 Skeleton 组件是一个简单的加载占位符 */}
          {/* 使用内联动画，不依赖外部样式 */}
          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '50%', 
            backgroundColor: '#f2f2f2', 
            opacity: 1, 
            transition: 'opacity 0.75s ease-in-out' 
          }} />
          <div style={{ 
            width: '60%', 
            height: '16px', 
            backgroundColor: '#f2f2f2', 
            borderRadius: '4px', 
            opacity: 0.7, 
            transition: 'opacity 0.75s ease-in-out 0.2s' 
          }} />
          <div style={{ 
            width: '40%', 
            height: '16px', 
            backgroundColor: '#f2f2f2', 
            borderRadius: '4px', 
            opacity: 0.5, 
            transition: 'opacity 0.75s ease-in-out 0.4s' 
          }} />
        </div>
  </Card>
);

// 懒加载带参数的组件
const LazyLoadedDetail = lazy(() => 
  import('./Detail').then(module => ({
    default: ({ id }: { id: string }) => <module.default />,
  }))
);

const ReactLazyExample: FC = () => {
  // 状态控制是否显示懒加载组件
  const [showLazyComponent, setShowLazyComponent] = React.useState(false);
  const [showDetailComponent, setShowDetailComponent] = React.useState(false);
  const [detailId] = React.useState('example-123');

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <Card style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: '16px 0' }}>React.lazy 使用示例</h2>
        <p style={{ margin: '16px 0' }}>
          React.lazy 允许你将组件的导入延迟到实际需要渲染时再进行，从而实现代码分割和按需加载，优化应用性能。
        </p>
      </Card>

      {/* 基础懒加载示例 */}
      <Card style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '16px 0' }}>基础懒加载</h3>
        <Button 
          color="primary" 
          onClick={() => setShowLazyComponent(!showLazyComponent)}
          style={{ marginBottom: '20px' }}
        >
          {showLazyComponent ? '隐藏懒加载组件' : '显示懒加载组件'}
        </Button>
        
        {showLazyComponent && (
          <Suspense fallback={<LoadingComponent />}>
            <LazyLoadedComponent />
          </Suspense>
        )}
      </Card>

      {/* 带参数的懒加载示例 */}
      <Card style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '16px 0' }}>带参数的懒加载</h3>
        <p style={{ margin: '16px 0' }}>ID: {detailId}</p>
        <Button 
          color="primary" 
          onClick={() => setShowDetailComponent(!showDetailComponent)}
          style={{ marginBottom: '20px' }}
        >
          {showDetailComponent ? '隐藏详情组件' : '显示详情组件'}
        </Button>
        
        {showDetailComponent && (
          <Suspense fallback={<LoadingComponent />}>
            <LazyLoadedDetail id={detailId} />
          </Suspense>
        )}
      </Card>

      {/* 路由懒加载说明 */}
      <Card>
        <h3 style={{ margin: '16px 0' }}>路由懒加载</h3>
        <p style={{ margin: '16px 0' }}>
          在实际项目中，通常会结合 React Router 实现路由级别的代码分割。下面是路由懒加载的示例代码结构：
        </p>
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '4px', overflow: 'auto' }}>
          <pre>
{`// 路由懒加载示例
const Home = lazy(() => import('./pages/Home'));
const Detail = lazy(() => import('./pages/Detail'));
const Others = lazy(() => import('./pages/Others'));

function AppRoutes() {
  return (
    <Router>
      <Suspense fallback={<LoadingComponent />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/others" element={<Others />} />
        </Routes>
      </Suspense>
    </Router>
  );
}`}
          </pre>
        </div>
      </Card>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
        <h4 style={{ margin: '0 0 10px 0' }}>注意事项：</h4>
        <ul style={{ margin: '0', paddingLeft: '20px' }}>
          <li>React.lazy 只能用于默认导出的组件</li>
          <li>必须配合 Suspense 组件使用，提供加载时的回退内容</li>
          <li>在生产环境中，Webpack 会自动将懒加载的组件分割成单独的代码块</li>
          <li>可以使用 Error Boundary 组件处理懒加载失败的情况</li>
        </ul>
      </div>
    </div>
  );
};

export default ReactLazyExample;