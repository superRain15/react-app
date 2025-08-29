import React from 'react';
import { TabBar } from 'antd-mobile';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const AppLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // 获取当前路径的一级路由作为activeKey
  const activeKey = location.pathname.split('/')[1] || '/';

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 顶部导航栏 */}
      <div style={{ backgroundColor: '#f8f8f8', padding: '16px', textAlign: 'center', fontSize: '18px', fontWeight: 'bold', borderBottom: '1px solid #eee' }}>
        我的应用
      </div>
      
      {/* 主要内容区域 */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </div>
      
      {/* 底部标签栏 */}
      <TabBar
        activeKey={activeKey}
        onChange={(key) => {
          navigate(key);
        }}
      >
        <TabBar.Item
          key="/"
          title="首页"
          icon={<div style={{ width: '22px', height: '22px', backgroundColor: '#999', borderRadius: '4px' }} />}
        />
        <TabBar.Item
          key="others"
          title="其他"
          icon={<div style={{ width: '22px', height: '22px', backgroundColor: '#999', borderRadius: '4px' }} />}
        />
        <TabBar.Item
          key="lazy-example"
          title="React.lazy示例"
          icon={<div style={{ width: '22px', height: '22px', backgroundColor: '#999', borderRadius: '4px' }} />}
        />
      </TabBar>
    </div>
  );
};

export default AppLayout;