import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Croissant,
  Beef,
  Cake,
  Coffee,
  Cookie,
  ArrowRight,
} from 'lucide-react';

import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

const categories = [
  {
    name: 'Pastries',
    Icon: Croissant,
    text: 'Flaky, buttery and freshly baked.',
    color: '#FFE0B2',
  },
  {
    name: 'Chips',
    Icon: Beef,
    text: 'Crispy sides and comfort bites.',
    color: '#FFF3B0',
  },
  {
    name: 'Cakes',
    Icon: Cake,
    text: 'Soft slices, celebration cakes and treats.',
    color: '#F8BBD0',
  },
  {
    name: 'Drinks',
    Icon: Coffee,
    text: 'Refreshing drinks for every craving.',
    color: '#B3E5FC',
  },
  {
    name: 'Snacks',
    Icon: Cookie,
    text: 'Quick bites made for anytime hunger.',
    color: '#C8E6C9',
  },
];

export default function CategorySection() {
  const { isDark } = useTheme();

  return (
    <section
      className={`${styles.categories} ${
        isDark ? styles.dark : styles.light
      }`}
    >
      <div className={styles.sectionHeader}>
        <motion.span
          className={styles.subtitle}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Browse Categories
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Explore Our Menu
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Choose from warm pastries, crispy chips, soft cakes,
          refreshing drinks and quick snacks.
        </motion.p>
      </div>

      <div className={styles.categoryGrid}>
        {categories.map((cat, index) => (
          <Link
            key={cat.name}
            href={`/menu?category=${cat.name.toLowerCase()}`}
            className={styles.categoryLink}
          >
            <motion.div
              className={`${styles.categoryCard} ${
                isDark ? styles.dark : styles.light
              }`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div
                className={styles.categoryIconWrapper}
                style={{ background: cat.color }}
              >
                <cat.Icon
                  size={38}
                  color="#8B4513"
                  strokeWidth={2}
                />
              </div>

              <h3>{cat.name}</h3>

              <p>{cat.text}</p>

              <span className={styles.categoryAction}>
                View items <ArrowRight size={15} />
              </span>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}