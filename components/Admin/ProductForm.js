import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Admin.module.css';

export default function ProductForm({ product, onSave, onCancel }) {
  const { isDark } = useTheme();

  const [form, setForm] = useState({
    name: product?.name || '',
    price: product?.price || '',
    category: product?.category || 'Pastries',
    description: product?.description || '',
    image: product?.image || '',
    available: product?.available ?? true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...form,
      price: Number(form.price),
      image: form.image.trim(),
    });
  };

  return (
    <form
      className={`${styles.form} ${isDark ? styles.dark : styles.light}`}
      onSubmit={handleSubmit}
    >
      <h2>{product ? 'Edit Product' : 'Add Product'}</h2>

      <div className={styles.field}>
        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Meat Pie"
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label>Price (₦)</label>
          <input
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            placeholder="1200"
            required
          />
        </div>

        <div className={styles.field}>
          <label>Category</label>
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Pastries</option>
            <option>Chips</option>
            <option>Cakes</option>
            <option>Drinks</option>
            <option>Snacks</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short product description"
          required
        />
      </div>

      <div className={styles.field}>
        <label>Image URL</label>
        <input
          name="image"
          type="url"
          value={form.image}
          onChange={handleChange}
          placeholder="https://example.com/product-image.jpg"
        />
        <small>
          Paste a direct image URL. Firebase Storage upload can be added later.
        </small>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          name="available"
          checked={form.available}
          onChange={handleChange}
        />
        Available in stock
      </label>

      <div className={styles.formActions}>
        <button type="button" onClick={onCancel} className={styles.cancelBtn}>
          Cancel
        </button>
        <button type="submit" className={styles.saveBtn}>
          Save
        </button>
      </div>
    </form>
  );
}