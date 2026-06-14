# 🎟️ 电子商品卷销售网站

一个现代化的电子商品卷（如 Netflix、Spotify、Xbox Game Pass 等）在线销售平台。

## ✨ 功能特性

- 🛍️ 浏览和搜索电子卷
- 🛒 购物车功能
- 💳 订单管理
- 📱 响应式设计
- 🎨 现代化 UI

## 🏗️ 技术栈

### 前端
- React 18
- Fetch API
- CSS3

### 后端
- Node.js
- Express.js
- CORS

## 📦 安装和运行

### 后端启动

```bash
cd backend
npm install
npm start
```

后端会运行在 `http://localhost:5000`

### 前端启动

```bash
cd frontend
npm install
npm start
```

前端会运行在 `http://localhost:3000`

## 📚 API 文档

### 获取所有卷
```
GET /api/vouchers
```

### 获取单个卷
```
GET /api/vouchers/:id
```

### 创建订单
```
POST /api/orders
Body: {
  "items": [...],
  "totalPrice": 99.99
}
```

### 获取订单
```
GET /api/orders/:orderId
```

### 获取所有订单
```
GET /api/orders
```

## 🚀 本地测试

1. 启动后端: `cd backend && npm install && npm start`
2. 启动前端: `cd frontend && npm install && npm start`
3. 访问 `http://localhost:3000`

---

Made with ❤️