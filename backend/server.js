const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 模拟数据库 - 电子卷数据
const vouchersData = [
  {
    id: 1,
    name: 'Amazon 50元卷',
    description: '亚马逊购物卷',
    price: 48,
    category: '购物'
  },
  {
    id: 2,
    name: 'Netflix 月卡',
    description: '流媒体服务',
    price: 59.99,
    category: '娱乐'
  },
  {
    id: 3,
    name: 'Spotify 3个月卡',
    description: '音乐流媒体',
    price: 29.99,
    category: '音乐'
  },
  {
    id: 4,
    name: 'Microsoft Office 365',
    description: '办公套件年卡',
    price: 69.99,
    category: '软件'
  },
  {
    id: 5,
    name: 'PlayStation Plus 会员',
    description: '游戏库订阅',
    price: 59.99,
    category: '游戏'
  },
  {
    id: 6,
    name: 'Adobe Creative Cloud',
    description: '创意软件订阅月卡',
    price: 52.99,
    category: '软件'
  },
  {
    id: 7,
    name: 'YouTube Premium',
    description: '无广告视频服务',
    price: 11.99,
    category: '视频'
  },
  {
    id: 8,
    name: 'iCloud+ 存储',
    description: '云存储200GB',
    price: 9.99,
    category: '云服务'
  }
];

// 订单存储
const orders = [];

// ========== 路由 ==========

// 获取所有卷
app.get('/api/vouchers', (req, res) => {
  res.json(vouchersData);
});

// 获取单个卷
app.get('/api/vouchers/:id', (req, res) => {
  const voucher = vouchersData.find(v => v.id === parseInt(req.params.id));
  if (!voucher) {
    return res.status(404).json({ error: '卷不存在' });
  }
  res.json(voucher);
});

// 创建订单
app.post('/api/orders', (req, res) => {
  try {
    const { items, totalPrice } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: '订单项为空' });
    }

    const order = {
      orderId: uuidv4(),
      items,
      totalPrice,
      status: 'pending',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    orders.push(order);

    res.status(201).json({
      success: true,
      orderId: order.orderId,
      totalPrice,
      message: '订单创建成功'
    });
  } catch (error) {
    res.status(500).json({ error: '服务器错误: ' + error.message });
  }
});

// 获取订单详情
app.get('/api/orders/:orderId', (req, res) => {
  const order = orders.find(o => o.orderId === req.params.orderId);
  if (!order) {
    return res.status(404).json({ error: '订单不存在' });
  }
  res.json(order);
});

// 获取所有订单
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: '服务器内部错误' });
});

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ 服务器运行在 http://localhost:${PORT}`);
  console.log(`📝 API 端点: http://localhost:${PORT}/api/vouchers`);
});