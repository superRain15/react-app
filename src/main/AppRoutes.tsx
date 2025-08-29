import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import AppLayout from './AppLayout';
import RouteCache from './RouteCache';
import type { FC } from 'react';

// 使用React.lazy懒加载非首页组件
const Detail = lazy(() => import('../pages/Detail'));
const Others = lazy(() => import('../pages/Others'));
const ReactLazyExample = lazy(() => import('../pages/ReactLazyExample'));

// 加载中占位符组件
const LoadingFallback = () => {
  // 创建旋转动画样式
  const spinnerStyle = {
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh', 
    backgroundColor: '#f8f8f8'
  };
  
  const spinnerInnerStyle = {
    width: '40px', 
    height: '40px', 
    borderRadius: '50%', 
    border: '3px solid #f3f3f3', 
    borderTop: '3px solid #3498db',
    animation: 'spin 1s linear infinite'
  };
  
  // 使用useEffect创建动态CSS
  React.useEffect(() => {
    // 检查是否已经存在spin动画
    if (!document.getElementById('loading-spinner-style')) {
      const style = document.createElement('style');
      style.id = 'loading-spinner-style';
      style.textContent = `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
      
      // 组件卸载时移除样式
      return () => {
        document.head.removeChild(style);
      };
    }
  }, []);
  
  return (
    <div style={spinnerStyle}>
      <div style={spinnerInnerStyle} />
    </div>
  );
};

const AppRoutes: FC = () => {
  // 定义哪些路由需要缓存
  const shouldCacheRoute = (path: string) => {
    // 例如，只缓存首页和其他页面，不缓存详情页
    return path === '/' || path.startsWith('/others');
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          {/* 使用RouteCache包装首页组件，启用缓存 */}
          <Route 
            index 
            element={
              <RouteCache 
                shouldCache={shouldCacheRoute} 
                preserveScroll={true}
                maxAge={60 * 60 * 1000} // 缓存1小时
              >
                <Home />
              </RouteCache>
            } 
          />
          
          {/* 详情页通常不需要缓存，因为每次查看的内容可能不同 */}
          {/* 使用Suspense包裹懒加载组件，并提供加载占位符 */}
          <Route path="detail/:id" element={
            <Suspense fallback={<LoadingFallback />}>
              <Detail />
            </Suspense>
          } />
          
          {/* 使用RouteCache包装其他页面组件，启用缓存 */}
          <Route 
            path="others" 
            element={
              <Suspense fallback={<LoadingFallback />}>
                <RouteCache 
                  shouldCache={shouldCacheRoute} 
                  preserveScroll={true}
                  maxAge={30 * 60 * 1000} // 缓存30分钟
                >
                  <Others />
                </RouteCache>
              </Suspense>
            } 
          />
          
          {/* 可以在这里添加更多需要缓存的路由 */}
          
          {/* React.lazy 示例页面 */}
          <Route path="/lazy-example" element={
            <Suspense fallback={<LoadingFallback />}>
              <ReactLazyExample />
            </Suspense>
          } />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;