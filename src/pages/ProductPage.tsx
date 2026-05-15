import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import Reviews from '../components/Reviews';

export default function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleFavorite, favorites } = useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="empty-state">
        <p>😔 Товар не найден</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          На главную
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Выберите размер!');
      return;
    }
    addToCart(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      <button
        className="btn btn-outline"
        onClick={() => navigate(-1)}
        style={{ marginBottom: 20 }}
      >
        ← Назад
      </button>

      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            maxWidth: 360,
            borderRadius: 12,
            objectFit: 'cover',
          }}
        />

        <div style={{ flex: 1, minWidth: 260 }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
            {product.category}
          </p>
          <h1 style={{ fontSize: '1.6rem', marginBottom: 12 }}>
            {product.name}
          </h1>
          <p style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 16 }}>
            {product.price.toLocaleString()} $
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
            {product.description}
          </p>

          <p style={{ marginBottom: 8, fontWeight: 600 }}>Цвет: {product.color}</p>

          {/* Размеры */}
          <p style={{ marginBottom: 8, fontWeight: 600 }}>Размер:</p>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {product.sizes.map((size) => (
              <button
                key={size}
                className={`category-btn ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          {!product.inStock && (
            <p style={{ color: '#e53e3e', marginBottom: 12 }}>
              ❌ Нет в наличии
            </p>
          )}

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              className="btn btn-primary"
              style={{ flex: 1 }}
              disabled={!product.inStock}
              onClick={handleAddToCart}
            >
              {added ? '✅ Добавлено!' : '🛒 В корзину'}
            </button>
            <button
              className="btn btn-outline"
              onClick={() => toggleFavorite(product.id)}
            >
              {favorites.includes(product.id) ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      </div>
      <Reviews productId={product.id} />
    </div>
  );
}