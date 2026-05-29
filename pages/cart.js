import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import CartItem from '../components/Cart/CartItem';
import CartSummary from '../components/Cart/CartSummary';
import CheckoutForm from '../components/Cart/CheckoutForm';
import { generateWhatsAppOrder } from '../lib/checkout';
import styles from '../styles/Cart.module.css';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart();
  const { isDark } = useTheme();
  const [checkout, setCheckout] = useState(false);

  const handleCheckout = (customer) => {
    const url = generateWhatsAppOrder(cart, customer);
    window.open(url, '_blank');
  };

  if (cart.length === 0) {
    return (
      <>
        <Head>
          <title>Cart - Crumbly Heaven</title>
        </Head>

        <main className={`${styles.cartPage} ${isDark ? styles.dark : styles.light}`}>
          <div className={styles.emptyCart}>
            <ShoppingBag size={58} />
            <h1>Your cart is empty</h1>
            <p>Add pastries, chips, cakes, drinks or snacks before checkout.</p>
            <Link href="/menu">Browse Menu</Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Cart - Crumbly Heaven</title>
      </Head>

      <main className={`${styles.cartPage} ${isDark ? styles.dark : styles.light}`}>
        <div className={styles.cartContainer}>
          <div className={styles.cartHeader}>
            <div>
              <Link href="/menu" className={styles.backLink}>
                <ArrowLeft size={16} />
                Continue Shopping
              </Link>
              <h1>Shopping Cart</h1>
              <p>Review your items and complete your order through WhatsApp.</p>
            </div>

            <button type="button" onClick={clearCart} className={styles.clearBtn}>
              Clear All
            </button>
          </div>

          <div className={styles.cartLayout}>
            <section className={styles.cartItems}>
              <AnimatePresence>
                {cart.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </AnimatePresence>
            </section>

            <aside className={styles.cartPanel}>
              {!checkout ? (
                <CartSummary total={getCartTotal()} onCheckout={() => setCheckout(true)} />
              ) : (
                <CheckoutForm onSubmit={handleCheckout} onBack={() => setCheckout(false)} />
              )}
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}