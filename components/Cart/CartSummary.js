import { ArrowRight } from 'lucide-react';
import styles from '../../styles/Cart.module.css';

export default function CartSummary({ total, onCheckout }) {
  return (
    <div className={styles.summaryCard}>
      <h2>Order Summary</h2>

      <div className={styles.summaryRow}>
        <span>Subtotal</span>
        <strong>₦{Number(total || 0).toLocaleString()}</strong>
      </div>

      <div className={styles.summaryRow}>
        <span>Payment</span>
        <strong>Via WhatsApp</strong>
      </div>

      <div className={styles.totalRow}>
        <span>Total</span>
        <strong>₦{Number(total || 0).toLocaleString()}</strong>
      </div>

      <button type="button" onClick={onCheckout} className={styles.checkoutBtn}>
        Proceed to Checkout <ArrowRight size={18} />
      </button>
    </div>
  );
}