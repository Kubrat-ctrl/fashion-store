import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useStore();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
  });
  const [saved, setSaved] = useState(false);

  if (!user) {
    navigate('/auth');
    return null;
  }

  const handleSave = () => {
    updateProfile(form);
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ maxWidth: 500, margin: '32px auto', padding: '0 24px' }}>
      <h1 style={{ marginBottom: 8 }}>Мой профиль</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>{user.email}</p>
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        color: 'var(--text)',
        borderRadius: 16,
        padding: 32,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: '#222', color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, marginBottom: 8,
        }}>
          {(user.name || user.email)[0].toUpperCase()}
        </div>

        {isEditing ? (
          <>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, color: '#888' }}>Имя</span>
              <input
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
                placeholder="Введите имя"
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, color: '#888' }}>Телефон</span>
              <input
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                style={inputStyle}
                placeholder="+7 (_) _-_-_"
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 13, color: '#888' }}>Город</span>
              <input
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
                style={inputStyle}
                placeholder="Ваш город"
              />
            </label>
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <button onClick={handleSave} style={btnPrimary}>Сохранить</button>
              <button onClick={() => setIsEditing(false)} style={btnSecondary}>Отмена</button>
            </div>
          </>
        ) : (
          <>
            <InfoRow label="Имя" value={user.name || '—'} />
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Телефон" value={user.phone || '—'} />
            <InfoRow label="Город" value={user.city || '—'} />
            <InfoRow label="Роль" value={user.isAdmin ? 'Администратор' : 'Покупатель'} />
            {saved && <p style={{ color: 'green', margin: 0 }}>✓ Изменения сохранены</p>}
            <button onClick={() => setIsEditing(true)} style={{ ...btnPrimary, marginTop: 8 }}>
              Редактировать
            </button>
          </>
        )}
      </div>

      <button onClick={handleLogout} style={{ ...btnSecondary, marginTop: 16, width: '100%' }}>
        Выйти из аккаунта
      </button>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
     <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{label}</span>
     <span style={{ fontWeight: 500, color: 'var(--text)' }}>{value}</span>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '10px 14px',
  borderRadius: 8,
  border: '1px solid #ddd',
  fontSize: 15,
  outline: 'none',
};

const btnPrimary: React.CSSProperties = {
  background: '#222',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
  padding: '12px 24px',
  fontSize: 15,
  cursor: 'pointer',
  flex: 1,
};

const btnSecondary: React.CSSProperties = {
  background: 'transparent',
  color: 'var(--text)',
  border: '1px solid #ddd',
  borderRadius: 8,
  padding: '12px 24px',
  fontSize: 15,
  cursor: 'pointer',
  flex: 1,
};