import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import FavoritesPage from './pages/FavoritesPage';
import AdminPage from './pages/AdminPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  const { isDarkTheme, user } = useStore();

  document.body.className = isDarkTheme ? 'dark' : '';

return (
    <div className="app">
      <BrowserRouter>
        <Navbar />
        <main>
        <Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/catalog" element={<CatalogPage />} />
  <Route path="/product/:id" element={<ProductPage />} />
  <Route path="/cart" element={<CartPage />} />
  <Route path="/favorites" element={<FavoritesPage />} />
  <Route path="/auth" element={<AuthPage />} />
  <Route path="/auth" element={<AuthPage />} />
  <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/auth" />} />
  <Route
    path="/admin"
    element={user?.isAdmin ? <AdminPage /> : <Navigate to="/auth" />}
  />
</Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;