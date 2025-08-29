import React from 'react';
import { Card, List, Button } from 'antd-mobile';
import { Link } from 'react-router-dom';
import type { FC } from 'react';

// 定义页面列表信息
interface PageInfo {
  id: string;
  title: string;
  description: string;
  path: string;
}

const Home: FC = () => {
  // 页面列表数据
  const pages: PageInfo[] = [
    {
      id: 'detail-1',
      title: '详情页面',
      description: '查看项目详细信息',
      path: '/detail/1'
    },
    {
      id: 'detail-2',
      title: '详情页面 2',
      description: '查看另一个项目的详细信息',
      path: '/detail/2'
    },
    {
      id: 'others',
      title: '其他内容',
      description: '浏览其他项目列表',
      path: '/others'
    },
    {
      id: 'lazy-example',
      title: 'React.lazy 示例',
      description: '学习 React 代码分割和懒加载',
      path: '/lazy-example'
    }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <Card style={{ marginBottom: '20px' }}>
        <h1 style={{ margin: '16px 0' }}>应用目录</h1>
        <p style={{ margin: '16px 0' }}>
          欢迎来到我们的移动应用！点击下方链接访问不同的功能页面。
        </p>
      </Card>
      
      {/* 页面链接列表 */}
      <Card style={{ marginBottom: '20px' }}>
        <List>
          {pages.map(page => (
            <List.Item
              key={page.id}
              title={page.title}
              description={page.description}
              extra={
                <Link to={page.path}>
                  <Button size="small" color="primary">
                    访问
                  </Button>
                </Link>
              }
              style={{ borderBottom: '1px solid #f0f0f0' }}
            />
          ))}
        </List>
      </Card>
      
      {/* 底部说明 */}
      <div style={{ textAlign: 'center', color: '#888', marginTop: '30px', fontSize: '14px' }}>
        <p style={{ margin: '16px 0' }}>
          您也可以使用底部导航栏快速切换主要页面
        </p>
      </div>
    </div>
  );
};

export default Home;