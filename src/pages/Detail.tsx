import React from 'react';
import { Card, Button } from 'antd-mobile';
import { useParams, useNavigate } from 'react-router-dom';
import type { FC } from 'react';

const Detail: FC = () => {
  const params = useParams<Record<string, string>>();
  const navigate = useNavigate();
  const itemId = params.id || '1';
  
  // 模拟数据 - 可以根据实际需求从API获取
  const itemDetails = {
    id: itemId,
    title: `详情页面 #${itemId}`,
    description: `这是ID为${itemId}的项目详情页面，您可以在这里查看详细信息。`,
    content: '这是项目的具体内容，包括各种详细信息、图片、数据等。',
    createdAt: new Date().toLocaleDateString('zh-CN')
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <Card style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: '0 0 16px 0' }}>{itemDetails.title}</h2>
        <p style={{ margin: '0 0 16px 0' }}>
          {itemDetails.description}
        </p>
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <p style={{ margin: '0 0 16px 0' }}>{itemDetails.content}</p>
          <p style={{ marginTop: '10px', color: '#888' }}>
            创建日期: {itemDetails.createdAt}
          </p>
        </div>
        <Button 
          color="primary" 
          style={{ marginTop: '20px' }} 
          onClick={() => navigate(-1)}
        >
          返回上一页
        </Button>
      </Card>
    </div>
  );
};

export default Detail;