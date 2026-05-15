import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, register } = useStore();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password || (!isLogin && !name)) {
      setError('Заполните все поля');
      return;
    }
    if (password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }
    setLoading(true);
    setError('');

    await new Promise((r) => setTimeout(r, 800));

    if (isLogin) {
      const success = login(email, password);
      setLoading(false);
      if (success) {
        navigate('/');
      } else {
        setError('Неверный email или пароль');
      }
    } else {
      const success = register(name, email, password);
      setLoading(false);
      if (success) {
        navigate('/');
      } else {
        setError('Пользователь с таким email уже существует');
      }
    }
  };

  return (
    <div style={{ maxWidth: 420, margin: '60px auto' }}>
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 20,
        padding: 36,
        boxShadow: 'var(--shadow)',
        border: '1px solid var(--border)',
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: 8, fontSize: '1.8rem' }}>
          👗 FashionStore
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 28 }}>
          {isLogin ? 'Войдите в аккаунт' : 'Создайте аккаунт'}
        </p>

        {/* Переключатель */}
        <div style={{
          display: 'flex',
          background: 'var(--bg)',
          borderRadius: 12,
          padding: 4,
          marginBottom: 24,
        }}>
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            style={{
              flex: 1, padding: '10px', border: 'none', borderRadius: 10,
              cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem',
              background: isLogin ? 'var(--bg-card)' : 'transparent',
              color: isLogin ? 'var(--text)' : 'var(--text-secondary)',
              boxShadow: isLogin ? 'var(--shadow)' : 'none',
              transition: 'all 0.2s',
            }}
          >
            Войти
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            style={{
              flex: 1, padding: '10px', border: 'none', borderRadius: 10,
              cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem',
              background: !isLogin ? 'var(--bg-card)' : 'transparent',
              color: !isLogin ? 'var(--text)' : 'var(--text-secondary)',
              boxShadow: !isLogin ? 'var(--shadow)' : 'none',
              transition: 'all 0.2s',
            }}
          >
            Регистрация
          </button>
        </div>

        {error && (
          <div style={{
            background: '#fff5f5', border: '1px solid #e53e3e',
            color: '#e53e3e', borderRadius: 10, padding: '10px 14px',
            marginBottom: 16, fontSize: '0.9rem',
          }}>
            ❌ {error}
          </div>
        )}

        {!isLogin && (
          <div className="form-group">
            <label>Имя</label>
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="example@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Пароль</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          />
        </div>

        <button
          className="btn btn-primary"
          style={{ width: '100%', padding: 14, marginTop: 8, fontSize: '1rem' }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? '⏳ Загрузка...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>

        {isLogin && (
          <div style={{
            marginTop: 20, padding: 14,
            background: 'var(--bg)', borderRadius: 10,
            fontSize: '0.82rem', color: 'var(--text-secondary)',
          }}>
            <p style={{ marginBottom: 4 }}>🔑 Тестовые аккаунты:</p>
            <p>👑 Админ: admin@store.com / admin123</p>
            <p>👤 Юзер: user@store.com / user123</p>
          </div>
        )}
      </div>
    </div>
  );
}