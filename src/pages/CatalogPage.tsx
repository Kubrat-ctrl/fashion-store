import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { categories } from '../api/products';
import type { Product } from '../types';

export default function CatalogPage() {
  const navigate = useNavigate();
  const {
    products,
    favorites,
    toggleFavorite,
    addToCart,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setCategory,
    sortBy,
    setSortBy,
  } = useStore();

  const filtered = products
    .filter((p) => {
      const matchCategory =
        selectedCategory === 'Все' || p.category === selectedCategory;
      const matchSearch = p.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
      <h1 className="page-title">Каталог одежды</h1>

      {/* Фильтры */}
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Поиск..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="price-asc">Цена: по возрастанию</option>
          <option value="price-desc">Цена: по убыванию</option>
          <option value="name">По названию</option>
        </select>
      </div>

      {/* Категории */}
      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Товары */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>😔 Товары не найдены</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map((product: Product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                onClick={() => navigate(`/product/${product.id}`)}
              />
              <div className="product-card-body">
                <p className="category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="price">{product.price.toLocaleString()} $</p>
                {!product.inStock && (
                  <p style={{ color: '#e53e3e', fontSize: '0.8rem' }}>
                    Нет в наличии
                  </p>
                )}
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
                  {favorites.includes(product.id) ? '❤️' : '🤍'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}