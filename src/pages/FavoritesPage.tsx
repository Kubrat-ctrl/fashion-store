import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function FavoritesPage() {
  const navigate = useNavigate();
  const { products, favorites, toggleFavorite, addToCart } = useStore();

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="empty-state" style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
        <p style={{ fontSize: '3rem' }}>❤️</p>
        <p style={{ fontSize: '1.2rem', margin: '16px 0' }}>
          Избранное пусто
        </p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Перейти в каталог
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
      <h1 className="page-title">Избранное</h1>

      <div className="product-grid">
        {favoriteProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              onClick={() => navigate(`/product/${product.id}`)}
            />
            <div className="product-card-body">
              <p className="category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="price">{product.price.toLocaleString()} ₽</p>
            </div>
            <div className="product-card-actions">
              <button
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={!product.inStock}
                onClick={() => addToCart(product, product.sizes[0])}
              >
                В корзину
              </button>
              <button
                className="btn btn-outline"
                onClick={() => toggleFavorite(product.id)}
              >
                ❤️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}