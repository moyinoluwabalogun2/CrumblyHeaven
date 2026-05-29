import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, Package } from 'lucide-react';
import styles from './Admin.module.css';

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <section className={styles.tableWrap}>
      <div className={styles.tableHeader}>
        <span>Product</span>
        <span>Category</span>
        <span>Price</span>
        <span>Status</span>
        <span>Actions</span>
      </div>

      <AnimatePresence>
        {products.map((product) => (
          <motion.article
            key={product.id}
            className={styles.productRow}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
          >
            <div className={styles.productInfo}>
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div className={styles.productIcon}>
                  <Package size={24} />
                </div>
              )}

              <div>
                <strong>{product.name}</strong>
                <small>{product.description}</small>
              </div>
            </div>

            <div className={styles.mobileMeta}>
              <span className={styles.catBadge}>{product.category}</span>
              <span className={styles.price}>
                ₦{Number(product.price || 0).toLocaleString()}
              </span>
              <span
                className={`${styles.status} ${
                  product.available ? styles.available : styles.unavailable
                }`}
              >
                {product.available ? 'Available' : 'Out of Stock'}
              </span>
            </div>

            <span className={styles.desktopCell}>
              <span className={styles.catBadge}>{product.category}</span>
            </span>

            <span className={`${styles.desktopCell} ${styles.price}`}>
              ₦{Number(product.price || 0).toLocaleString()}
            </span>

            <span className={styles.desktopCell}>
              <span
                className={`${styles.status} ${
                  product.available ? styles.available : styles.unavailable
                }`}
              >
                {product.available ? 'Available' : 'Out of Stock'}
              </span>
            </span>

            <div className={styles.rowActions}>
              <button type="button" onClick={() => onEdit(product)} aria-label="Edit product">
                <Edit size={16} />
              </button>
              <button type="button" onClick={() => onDelete(product.id)} aria-label="Delete product">
                <Trash2 size={16} />
              </button>
            </div>
          </motion.article>
        ))}
      </AnimatePresence>

      {products.length === 0 && (
        <div className={styles.empty}>
          <Package size={42} />
          <p>No products found</p>
        </div>
      )}
    </section>
  );
}