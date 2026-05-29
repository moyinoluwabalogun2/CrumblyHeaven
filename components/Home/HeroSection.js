import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight,
  Star,
  Users,
  Package,
  Croissant,
  Cake,
  Cookie,
  Beef,
  Sandwich,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

export default function HeroSection() {
  const { isDark } = useTheme();

  const floating = [
    { Icon: Croissant, top: '12%', left: '8%', delay: 0 },
    { Icon: Cake, top: '18%', right: '12%', delay: 0.4 },
    { Icon: Cookie, bottom: '18%', left: '12%', delay: 0.8 },
    { Icon: Beef, bottom: '28%', right: '8%', delay: 1.2 },
    { Icon: Sandwich, top: '52%', left: '4%', delay: 1.6 },
  ];

  return (
    <section className={`${styles.hero} ${isDark ? styles.dark : styles.light}`}>
      <div className={styles.heroGlow} />

      <div className={styles.heroBg}>
        {floating.map((item, index) => (
          <motion.div
            key={index}
            className={styles.floatingIcon}
            style={{
              top: item.top,
              left: item.left,
              right: item.right,
              bottom: item.bottom,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.65, y: [0, -18, 0], scale: [1, 1.06, 1] }}
            transition={{
              opacity: { delay: item.delay, duration: 0.8 },
              y: { repeat: Infinity, duration: 4, delay: item.delay },
              scale: { repeat: Infinity, duration: 4, delay: item.delay },
            }}
          >
            <item.Icon size={34} strokeWidth={1.5} />
          </motion.div>
        ))}
      </div>

      <div className={styles.heroContent}>
        <motion.div
          className={styles.heroText}
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
        >
          <span className={styles.welcome}>
            <Sparkles size={16} />
            Welcome to Crumbly Heaven
          </span>

          <h1>
            Freshly Baked
            <span className={styles.highlight}> Happiness</span>
          </h1>

          <p>
            Handcrafted pastries, cakes, chips, snacks and drinks made fresh with
            rich flavours, warm comfort and a little bit of heaven in every bite.
          </p>

          <div className={styles.heroButtons}>
            <Link href="/menu" className={styles.primaryButton}>
              View Menu <ArrowRight size={19} />
            </Link>
            <Link href="/menu" className={styles.secondaryButton}>
              Order Now
            </Link>
          </div>

          <div className={styles.stats}>
            <div>
              <Package size={19} />
              <span>50+</span>
              <small>Menu Items</small>
            </div>
            <div>
              <Users size={19} />
              <span>1000+</span>
              <small>Happy Customers</small>
            </div>
            <div>
              <Star size={19} fill="#FFD166" color="#FFD166" />
              <span>4.9</span>
              <small>Customer Rating</small>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.heroImage}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
        >
          <motion.div
            className={styles.heroImageContainer}
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          >
            <div className={styles.mainImage}>
  <img
    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800"
    alt="Fresh Pastry"
    className={styles.heroImg}
  />
</div>
            <motion.div
              className={styles.badge}
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2.6 }}
            >
              <Star size={17} fill="#FFD166" color="#FFD166" />
              <div>
                <span>4.9</span>
                <small>Top Rated</small>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}