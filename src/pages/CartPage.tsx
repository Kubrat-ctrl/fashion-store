import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function CartPage() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useStore();

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="empty-state" style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
        <p style={{ fontSize: '3rem' }}>🛒</p>
        <p style={{ fontSize: '1.2rem', margin: '16px 0' }}>Корзина пуста</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Перейти в каталог
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 className="page-title" style={{ margin: 0 }}>Корзина</h1>
        <button className="btn btn-danger" onClick={clearCart}>
          Очистить
        </button>
      </div>

      {cartItems.map((item) => (
        <div key={`${item.product.id}-${item.size}`} className="cart-item">
          <img src={item.product.image} alt={item.product.name} />
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: 4 }}>{item.product.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Размер: {item.size}
            </p>
            <p style={{ fontWeight: 700, margin: '8px 0' }}>
              {item.product.price.toLocaleString()} $
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button
                className="btn btn-outline"
                style={{ padding: '4px 12px' }}
                onClick={() =>
                  item.quantity > 1
                    ? updateQuantity(item.product.id, item.size, item.quantity - 1)
                    : removeFromCart(item.product.id, item.size)
                }
              >
                −
              </button>
              <span style={{ fontWeight: 600 }}>{item.quantity}</span>
              <button
                className="btn btn-outline"
                style={{ padding: '4px 12px' }}
                onClick={() =>
                  updateQuantity(item.product.id, item.size, item.quantity + 1)
                }
              >
                +
              </button>
              <button
                className="btn btn-danger"
                style={{ marginLeft: 'auto' }}
                onClick={() => removeFromCart(item.product.id, item.size)}
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Итого */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 12,
        padding: 20,
        marginTop: 20,
        boxShadow: 'var(--shadow)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontSize: '1.1rem' }}>Итого:</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>
            {total.toLocaleString()} ₽
          </span>
        </div>
        <button
          className="btn btn-primary"
          style={{ width: '100%', padding: '12px' }}
          onClick={() => {
            clearCart();
            alert('✅ Заказ оформлен! Спасибо за покупку!');
            navigate('/');
          }}
        >
          Оформить заказ
        </button>
      </div>
    </div>
  );
}