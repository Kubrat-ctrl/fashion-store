import { Link } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const { cartItems, favorites, user, isDarkTheme, toggleTheme, logout } = useStore();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">👗 FashionStore</Link>

        <div className="navbar-links">
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
          <Link to="/favorites">
            ❤️<span> Избранное</span>
            {favorites.length > 0 && (
              <span className="badge">{favorites.length}</span>
            )}
          </Link>
          <Link to="/cart">
            🛒<span> Корзина</span>
            {cartCount > 0 && (
              <span className="badge">{cartCount}</span>
            )}
          </Link>

          {user ? (
            <>
            {user.isAdmin && (
              <Link to="/admin">⚙️ <span>Админка</span></Link>
            )}
            <Link to="/profile">👤 <span>{user.name || 'Профиль'}</span></Link>
            <button className="btn btn-outline" onClick={logout}>
              Выйти
            </button>
          </>
          ) : (
            <Link to="/auth">
              <button className="btn btn-primary">Войти</button>
            </Link>
          )}

          <button className="btn btn-outline" onClick={toggleTheme}>
            {isDarkTheme ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  );
}