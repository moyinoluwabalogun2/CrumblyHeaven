import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../../context/CartContext';
import { ShoppingCart, Sun, Moon, Menu, X, Croissant, Phone, Mail, MapPin } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <div className={`${styles.layout} ${isDark ? styles.dark : styles.light}`}>
      <nav className={`${styles.navbar} ${isDark ? styles.dark : styles.light}`}>
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            <div className={styles.logoPlaceholder}>
              <Croissant size={24} color="white" />
            </div>
            <span className={styles.brandName}>Crumbly Heaven</span>
          </Link>

          <div className={styles.navLinks}>
            <Link href="/menu">Menu</Link>
            <Link href="/#gallery">Gallery</Link>
            <Link href="/#contact">Contact</Link>
          </div>

          <div className={styles.navActions}>
            <button onClick={toggleTheme} className={styles.iconButton} aria-label="Toggle theme">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link href="/cart" className={styles.cartButton}>
              <ShoppingCart size={20} />
              {getCartCount() > 0 && (
                <span className={styles.cartBadge}>{getCartCount()}</span>
              )}
            </Link>

            <button
              className={styles.menuButton}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={`${styles.mobileMenu} ${isDark ? styles.dark : styles.light}`}>
            <Link href="/menu" onClick={() => setMenuOpen(false)}>Menu</Link>
            <Link href="/#gallery" onClick={() => setMenuOpen(false)}>Gallery</Link>
            <Link href="/#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </div>
        )}
      </nav>

      <main className={styles.main}>{children}</main>

      <footer className={`${styles.footer} ${isDark ? styles.dark : styles.light}`}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <div className={styles.footerBrand}>
              <div className={styles.logoPlaceholder}>
                <Croissant size={20} color="white" />
              </div>
              <h3>Crumbly Heaven</h3>
            </div>
            <p>Fresh pastries, cakes, chips, snacks and drinks made with warmth and care.</p>
          </div>

          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <Link href="/menu">Menu</Link>
            <Link href="/#gallery">Gallery</Link>
            <Link href="/#contact">Contact</Link>
            <Link href="/cart">Cart</Link>
          </div>

          <div className={styles.footerSection}>
            <h4>Contact Info</h4>
            <p><MapPin size={14} /> 123 Bakery Street, Lagos</p>
            <p><Phone size={14} /> +234 801 234 5678</p>
            <p><Mail size={14} /> hello@crumblyheaven.com</p>
          </div>

          <div className={styles.footerSection}>
            <h4>Opening Hours</h4>
            <p>Mon - Fri: 7:00 AM - 9:00 PM</p>
            <p>Sat - Sun: 8:00 AM - 10:00 PM</p>
            <p>Available for pre-orders and event boxes.</p>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Crumbly Heaven. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}