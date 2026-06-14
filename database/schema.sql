-- 用户表
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 卷表
CREATE TABLE vouchers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50),
  stock INT DEFAULT 1000,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 订单表
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id VARCHAR(36) UNIQUE NOT NULL,
  user_id INT,
  total_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- 订单项目表
CREATE TABLE order_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  order_id INT NOT NULL,
  voucher_id INT NOT NULL,
  quantity INT DEFAULT 1,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (voucher_id) REFERENCES vouchers(id)
);

-- 插入示例数据
INSERT INTO vouchers (name, description, price, category) VALUES
  ('Amazon 50元卷', '亚马逊购物卷', 48.00, '购物'),
  ('Netflix 月卡', '流媒体服务', 59.99, '娱乐'),
  ('Spotify 3个月卡', '音乐流媒体', 29.99, '音乐'),
  ('Microsoft Office 365', '办公套件年卡', 69.99, '软件'),
  ('PlayStation Plus 会员', '游戏库订阅', 59.99, '游戏'),
  ('Adobe Creative Cloud', '创意软件订阅月卡', 52.99, '软件'),
  ('YouTube Premium', '无广告视频服务', 11.99, '视频'),
  ('iCloud+ 存储', '云存储200GB', 9.99, '云服务');