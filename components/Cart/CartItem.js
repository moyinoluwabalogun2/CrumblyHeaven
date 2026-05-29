import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, Package } from 'lucide-react';
import styles from '../../styles/Cart.module.css';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const price = Number(item.price || 0);
  const quantity = Number(item.quantity || 1);
  const itemTotal = price * quantity;

  return (
    <motion.article
      className={styles.cartItem}
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
    >
      <div className={styles.itemImage}>
        {item.image ? (
          <img src={item.image} alt={item.name} />
        ) : (
          <Package size={28} />
        )}
      </div>

      <div className={styles.itemInfo}>
        <h3>{item.name}</h3>
        <p>{item.category}</p>
        <strong>₦{price.toLocaleString()}</strong>
      </div>

      <div className={styles.itemControls}>
        <div className={styles.qtyControl}>
          <button type="button" onClick={() => onUpdateQuantity(item.id, quantity - 1)}>
            <Minus size={15} />
          </button>
          <span>{quantity}</span>
          <button type="button" onClick={() => onUpdateQuantity(item.id, quantity + 1)}>
            <Plus size={15} />
          </button>
        </div>

        <strong className={styles.itemTotal}>₦{itemTotal.toLocaleString()}</strong>

        <button type="button" className={styles.removeBtn} onClick={() => onRemove(item.id)}>
          <Trash2 size={17} />
        </button>
      </div>
    </motion.article>
  );
}