import React from 'react';
import { Card, List, Button, Badge } from 'antd-mobile';
import type { FC } from 'react';

// 模拟数据 - 其他项目列表
const otherItems = [
  { id: '1', name: '项目一', description: '这是第一个其他项目', badge: 3 },
  { id: '2', name: '项目二', description: '这是第二个其他项目', badge: 0 },
  { id: '3', name: '项目三', description: '这是第三个其他项目', badge: 5 },
  { id: '4', name: '项目四', description: '这是第四个其他项目', badge: 1 }
];

const Others: FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <Card style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: '16px 0' }}>其他内容</h2>
        <p style={{ margin: '16px 0' }}>
          这是其他内容页面，您可以在这里查看更多相关信息和项目列表。
        </p>
      </Card>
      
      <Card>
        <List>
          {otherItems.map(item => (
            <List.Item
              key={item.id}
              prefix={item.badge > 0 ? <Badge content={item.badge} /> : null}
              description={item.description}
              extra={<Button size="small">查看</Button>}
            >
              {item.name}
            </List.Item>
          ))}
        </List>
      </Card>
      
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <Button fill="outline">加载更多</Button>
      </div>
    </div>
  );
};

export default Others;