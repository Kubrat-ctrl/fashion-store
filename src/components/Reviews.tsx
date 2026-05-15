import { useState } from 'react';
import { useStore } from '../store/useStore';

interface Props {
  productId: string;
}

export default function Reviews({ productId }: Props) {
  const { reviews, addReview, user } = useStore();
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [author, setAuthor] = useState(user?.email || '');

  const productReviews = reviews.filter((r) => r.productId === productId);

  const handleSubmit = () => {
    if (!text.trim() || !author.trim()) {
      alert('Заполните все поля!');
      return;
    }
    addReview({
      id: Date.now().toString(),
      productId,
      author,
      rating,
      text,
      date: new Date().toLocaleDateString('ru-RU'),
    });
    setText('');
    setRating(5);
  };

  return (
    <div style={{ marginTop: 48 }}>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 24 }}>
        Отзывы ({productReviews.length})
      </h2>

      {/* Форма */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
        border: '1px solid var(--border)',
      }}>
        <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>Оставить отзыв</h3>

        <div className="form-group">
          <label>Ваше имя</label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Имя..."
          />
        </div>

        <div className="form-group">
          <label>Оценка</label>
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                style={{
                  fontSize: '1.8rem',
                  cursor: 'pointer',
                  opacity: star <= rating ? 1 : 0.3,
                  transition: 'opacity 0.2s',
                }}
              >
                ⭐
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Отзыв</label>
          <textarea
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Напишите ваш отзыв..."
          />
        </div>

        <button className="btn btn-primary" onClick={handleSubmit}>
          Отправить отзыв
        </button>
      </div>

      {/* Список отзывов */}
      {productReviews.length === 0 ? (
        <div className="empty-state" style={{ padding: 32 }}>
          <p>😊 Будьте первым, кто оставит отзыв!</p>
        </div>
      ) : (
        productReviews.map((review) => (
          <div key={review.id} style={{
            background: 'var(--bg-card)',
            borderRadius: 16,
            padding: 20,
            marginBottom: 12,
            border: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <span style={{ fontWeight: 600 }}>{review.author}</span>
                <span style={{ marginLeft: 8 }}>
                  {'⭐'.repeat(review.rating)}
                </span>
              </div>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {review.date}
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              {review.text}
            </p>
          </div>
        ))
      )}
    </div>
  );
}