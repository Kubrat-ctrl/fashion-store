import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function LandingPage() {
  const navigate = useNavigate();
  const { setCategory } = useStore();

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif' }}>

      {/* HERO */}
      <section style={{
        minHeight: '90vh',
        background: 'linear-gradient(135deg, #1c1c1c 0%, #3a3a3a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 24px',
        position: 'relative',
        overflow: 'hidden',
        margin: '-32px -24px -32px -24px',
        width: 'calc(100% + 48px)',
        overflowX: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ color: '#c8a96e', fontSize: '0.9rem', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: 16 }}>
            Новая коллекция 2026
          </p>
          <h1 style={{ color: 'white', fontSize: 'clamp(2.5rem, 8vw, 5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-2px' }}>
            Одевайся<br />
            <span style={{ color: '#c8a96e' }}>с характером</span>
          </h1>
          <p style={{ color: '#aaa', fontSize: '1.1rem', maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Откройте для себя современную моду — стильная одежда для тех, кто знает себе цену.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/catalog')} style={{
              padding: '16px 40px', background: '#c8a96e', color: 'white',
              border: 'none', borderRadius: 50, fontSize: '1rem', fontWeight: 700, cursor: 'pointer',
            }}>
              Смотреть каталог →
            </button>
            <button onClick={() => navigate('/catalog')} style={{
              padding: '16px 40px', background: 'transparent', color: 'white',
              border: '2px solid rgba(255,255,255,0.3)', borderRadius: 50, fontSize: '1rem', cursor: 'pointer',
            }}>
              Новинки
            </button>
          </div>
        </div>
      </section>

      {/* КАТЕГОРИИ */}
      <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: 8, color: 'var(--text)' }}>
            Категории
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 48 }}>
            Найди свой стиль
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {[
              { name: 'Футболки', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
              { name: 'Джинсы', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400' },
              { name: 'Платья', img: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400' },
              { name: 'Верхняя одежда', img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400' },
            ].map((cat) => (
              <div key={cat.name} onClick={() => { setCategory(cat.name); navigate('/catalog'); }}
                style={{ borderRadius: 16, overflow: 'hidden', cursor: 'pointer', position: 'relative', height: 280 }}>
                <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  padding: '40px 20px 20px',
                }}>
                  <span style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem' }}>{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section style={{ padding: '80px 24px', background: 'var(--bg-card)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 800, marginBottom: 48, color: 'var(--text)' }}>
            Почему выбирают нас
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {[
              { icon: '🚚', title: 'Быстрая доставка', desc: 'Доставим ваш заказ за 1-3 дня по всей стране' },
              { icon: '✅', title: 'Качество', desc: 'Только проверенные бренды и материалы' },
              { icon: '↩️', title: 'Возврат 30 дней', desc: 'Не подошло — вернём деньги без вопросов' },
              { icon: '🔒', title: 'Безопасность', desc: 'Защищённые платежи и конфиденциальность' },
            ].map((item) => (
              <div key={item.title} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text)' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: '#1c1c1c', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '2.2rem', fontWeight: 800, marginBottom: 16 }}>
          Готов обновить гардероб?
        </h2>
        <p style={{ color: '#aaa', marginBottom: 32, fontSize: '1.1rem' }}>
          Более 12 товаров в каталоге. Новинки каждую неделю.
        </p>
        <button onClick={() => navigate('/catalog')} style={{
          padding: '16px 48px', background: '#c8a96e', color: 'white',
          border: 'none', borderRadius: 50, fontSize: '1.1rem', fontWeight: 700, cursor: 'pointer',
        }}>
          Перейти в магазин →
        </button>
      </section>

    </div>
  );
}