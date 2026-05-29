/* eslint-disable @next/next/no-img-element */

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

const items = [
  {
    title: 'Signature Cakes',
    size: 'large',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587',
  },
  {
    title: 'Fresh Pastries',
    size: 'small',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff',
  },
  {
    title: 'Cookies',
    size: 'medium',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e',
  },
  {
    title: 'Cupcakes',
    size: 'medium',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d',
  },
  {
    title: 'Meat Pie',
    size: 'large',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
  },
  {
    title: 'Donuts',
    size: 'small',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307',
  },
  {
    title: 'Cold Drinks',
    size: 'medium',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e',
  },
  {
    title: 'Snacks',
    size: 'large',
    image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f',
  },
];

export default function GallerySection() {
  const { isDark } = useTheme();

  return (
    <section
      className={`${styles.gallery} ${isDark ? styles.dark : styles.light}`}
      id="gallery"
    >
      <div className={styles.sectionHeader}>
        <motion.span className={styles.subtitle}>Our Gallery</motion.span>
        <motion.h2>A Visual Feast</motion.h2>
        <motion.p>
          A warm preview of the pastries, cakes, snacks and drinks customers can expect.
        </motion.p>
      </div>

      <div className={styles.masonryGrid}>
        {items.map((item, index) => (
          <motion.div
            key={item.title}
            className={`${styles.galleryItem} ${styles[item.size]}`}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <div className={styles.galleryContent}>
              <img
                src={item.image}
                alt={item.title}
                className={styles.galleryImage}
              />
            </div>

            <div className={styles.galleryOverlay}>
              <div>
                <Heart size={18} />
                <span>{item.title}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}