import { useState } from 'react';
import { useStore } from '../store/useStore';
import type { Product } from '../types';

const emptyProduct: Omit<Product, 'id'> = {
  name: '',
  price: 0,
  category: 'Футболки',
  image: '',
  description: '',
  sizes: ['S', 'M', 'L'],
  color: '',
  inStock: true,
};

export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyProduct);

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
      description: product.description,
      sizes: product.sizes,
      color: product.color,
      inStock: product.inStock,
    });
    setShowForm(true);
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) {
      alert('Заполните название и цену!');
      return;
    }

    if (editingProduct) {
      updateProduct({ ...form, id: editingProduct.id });
    } else {
      addProduct({ ...form, id: Date.now().toString() });
    }

    setShowForm(false);
    setEditingProduct(null);
    setForm(emptyProduct);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setForm(emptyProduct);
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 className="page-title" style={{ margin: 0 }}>⚙️ Админ панель</h1>
        <button
          className="btn btn-primary"
          onClick={() => { setShowForm(true); setEditingProduct(null); setForm(emptyProduct); }}
        >
          + Добавить товар
        </button>
      </div>

      {/* Форма */}
      {showForm && (
        <div style={{
          background: 'var(--bg-card)',
          borderRadius: 16,
          padding: 24,
          marginBottom: 24,
          boxShadow: 'var(--shadow)',
        }}>
          <h2 style={{ marginBottom: 20 }}>
            {editingProduct ? '✏️ Редактировать товар' : '➕ Новый товар'}
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label>Название</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Название товара"
              />
            </div>
            <div className="form-group">
              <label>Цена (₽)</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>Категория</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option>Футболки</option>
                <option>Джинсы</option>
                <option>Верхняя одежда</option>
                <option>Спорт</option>
                <option>Платья</option>
              </select>
            </div>
            <div className="form-group">
              <label>Цвет</label>
              <input
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
                placeholder="Чёрный"
              />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Ссылка на изображение</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Описание</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Описание товара..."
              />
            </div>
            <div className="form-group">
              <label>В наличии</label>
              <select
                value={form.inStock ? 'true' : 'false'}
                onChange={(e) => setForm({ ...form, inStock: e.target.value === 'true' })}
              >
                <option value="true">Да</option>
                <option value="false">Нет</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button className="btn btn-primary" onClick={handleSubmit}>
              {editingProduct ? 'Сохранить' : 'Добавить'}
            </button>
            <button className="btn btn-outline" onClick={handleCancel}>
              Отмена
            </button>
          </div>
        </div>
      )}

      {/* Таблица товаров */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: 'var(--shadow)',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Фото</th>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Название</th>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Категория</th>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Цена</th>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Наличие</th>
              <th style={{ padding: '14px 16px', textAlign: 'left' }}>Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <td style={{ padding: '12px 16px' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 8 }}
                  />
                </td>
                <td style={{ padding: '12px 16px', fontWeight: 500 }}>
                  {product.name}
                </td>
                <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>
                  {product.category}
                </td>
                <td style={{ padding: '12px 16px', fontWeight: 700 }}>
                  {product.price.toLocaleString()} ₽
                </td>
                <td style={{ padding: '12px 16px' }}>
                  {product.inStock ? (
                    <span style={{ color: 'green' }}>✅ Есть</span>
                  ) : (
                    <span style={{ color: '#e53e3e' }}>❌ Нет</span>
                  )}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      className="btn btn-outline"
                      onClick={() => handleEdit(product)}
                    >
                      ✏️
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => {
                        if (confirm(`Удалить "${product.name}"?`)) {
                          deleteProduct(product.id);
                        }
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}