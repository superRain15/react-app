import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import type { FC, ReactNode } from 'react';

interface RouteCacheProps {
  children: ReactNode;
  cacheKey?: string;
  shouldCache?: (location: string) => boolean;
  maxAge?: number; // 缓存最大时间(毫秒)
  preserveScroll?: boolean; // 是否保留滚动位置
}

interface CacheEntry {
  component: ReactNode;
  timestamp: number;
  scrollPosition?: { x: number; y: number };
}

const RouteCache: FC<RouteCacheProps> = ({ 
  children, 
  cacheKey, 
  shouldCache = () => true,
  maxAge = 30 * 60 * 1000, // 默认缓存30分钟
  preserveScroll = true
}) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const searchParams = location.search;
  const [cache, setCache] = useState<Record<string, CacheEntry>>({});
  const [cachedComponent, setCachedComponent] = useState<ReactNode>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // 使用路径和查询参数作为缓存键，确保参数变化时重新渲染
  const key = cacheKey || `${currentPath}${searchParams}`;

  // 保存滚动位置
  useEffect(() => {
    if (!preserveScroll || !contentRef.current) return;
    
    const handleBeforeUnload = () => {
      if (shouldCache(currentPath)) {
        setCache(prev => ({
          ...prev,
          [key]: {
            ...prev[key],
            scrollPosition: {
              x: window.scrollX,
              y: window.scrollY
            }
          }
        }));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [key, currentPath, shouldCache, preserveScroll]);

  useEffect(() => {
    // 检查是否应该缓存当前路由
    if (shouldCache(currentPath)) {
      // 检查是否有缓存的组件且未过期
      if (cache[key] && Date.now() - cache[key].timestamp < maxAge) {
        setCachedComponent(cache[key].component);
        
        // 恢复滚动位置
        setTimeout(() => {
          if (cache[key].scrollPosition && preserveScroll) {
            window.scrollTo(
              cache[key].scrollPosition.x,
              cache[key].scrollPosition.y
            );
          }
        }, 10);
        
        return;
      }
    }
    
    // 如果不应该缓存或没有缓存，渲染新组件
    setCachedComponent(children);
    
    // 将新组件添加到缓存中
    if (shouldCache(currentPath)) {
      setCache(prev => ({
        ...prev,
        [key]: {
          component: children,
          timestamp: Date.now()
        }
      }));
    }
  }, [children, key, currentPath, searchParams, cache, shouldCache, maxAge, preserveScroll]);

  return <div ref={contentRef}>{cachedComponent}</div>;
};

export default RouteCache;