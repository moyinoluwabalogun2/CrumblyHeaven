import { motion } from 'framer-motion';
import {
  Plus,
  Croissant,
  Cake,
  Beef,
  Coffee,
  Cookie,
  Package,
} from 'lucide-react';

import { useTheme } from '../../context/ThemeContext';
import styles from './ProductCard.module.css';

const icons = {
  Pastries: Croissant,
  Cakes: Cake,
  Chips: Beef,
  Drinks: Coffee,
  Snacks: Cookie,
};

export default function ProductCard({ product, onAdd }) {
  const { isDark } = useTheme();

  const Icon = icons[product.category] || Package;
  const isAvailable = product.available !== false;
  const price = Number(product.price || 0);

  return (
    <motion.article
      className={`${styles.card} ${isDark ? styles.dark : styles.light} ${
        !isAvailable ? styles.unavailable : ''
      }`}
      whileHover={{ y: -6 }}
    >
      <div className={styles.imageContainer}>
        {product.image ? (
          <img src={product.image} alt={product.name} className={styles.img} />
        ) : (
          <div className={styles.iconPlaceholder}>
            <Icon size={54} />
          </div>
        )}

        {!isAvailable && <div className={styles.outOfStock}>Out of Stock</div>}

        <span className={styles.categoryBadge}>
          <Icon size={14} />
          {product.category || 'Product'}
        </span>
      </div>

      <div className={styles.content}>
        <h3>{product.name || 'Untitled Product'}</h3>

        <p className={styles.desc}>
          {product.description || 'Freshly prepared item from Crumbly Heaven.'}
        </p>

        <div className={styles.bottom}>
          <span className={styles.price}>₦{price.toLocaleString()}</span>

          <button
            type="button"
            className={styles.addBtn}
            disabled={!isAvailable}
            onClick={() => onAdd(product)}
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}