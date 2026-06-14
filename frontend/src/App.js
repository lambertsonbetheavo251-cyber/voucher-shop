import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [vouchers, setVouchers] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchVouchers();
  }, []);

  const fetchVouchers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/vouchers');
      if (!response.ok) {
        throw new Error('网络请求失败');
      }
      const data = await response.json();
      setVouchers(data);
      setLoading(false);
    } catch (error) {
      console.error('获取卷失败:', error);
      setError('无法连接到服务器，请确保后端运行在 http://localhost:5000');
      setLoading(false);
    }
  };

  const addToCart = (voucher) => {
    setCart([...cart, voucher]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('购物车为空');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cart,
          totalPrice: getTotalPrice()
        })
      });
      const data = await response.json();
      if (response.ok) {
        alert('订单创建成功！\n订单号: ' + data.orderId);
        setCart([]);
      } else {
        alert('创建订单失败: ' + data.error);
      }
    } catch (error) {
      alert('创建订单失败: ' + error.message);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎟️ 电子商品卷商城</h1>
        <div className="cart-info">🛒 购物车: {cart.length} 件</div>
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
        </div>
      )}

      <div className="container">
        <div className="vouchers-section">
          <h2>商品卷列表</h2>
          {loading ? (
            <p className="loading">加载中...</p>
          ) : error ? (
            <div className="retry-section">
              <p>{error}</p>
              <button onClick={fetchVouchers} className="retry-btn">重新连接</button>
            </div>
          ) : (
            <div className="vouchers-grid">
              {vouchers.map((voucher) => (
                <div key={voucher.id} className="voucher-card">
                  <h3>{voucher.name}</h3>
                  <p className="description">{voucher.description}</p>
                  <p className="price">¥{voucher.price.toFixed(2)}</p>
                  <p className="category">📦 {voucher.category}</p>
                  <button 
                    onClick={() => addToCart(voucher)}
                    className="add-btn"
                  >
                    加入购物车
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="cart-section">
          <h2>购物车</h2>
          {cart.length === 0 ? (
            <p className="empty-cart">购物车为空</p>
          ) : (
            <>
              <ul className="cart-items">
                {cart.map((item, index) => (
                  <li key={index} className="cart-item">
                    <div className="item-info">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">¥{item.price.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => removeFromCart(index)}
                      className="remove-btn"
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              <div className="total">
                <strong>总计: ¥{getTotalPrice()}</strong>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                💳 去结账
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;