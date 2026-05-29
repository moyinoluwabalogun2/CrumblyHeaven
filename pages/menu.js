import { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal } from 'lucide-react';

import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/Menu/ProductCard';
import { getAllProducts } from '../lib/products';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import styles from '../styles/Menu.module.css';

const categories = ['All', 'Pastries', 'Chips', 'Cakes', 'Drinks', 'Snacks'];

const normaliseCategory = (value) => {
  if (!value) return 'All';

  const matched = categories.find(
    (cat) => cat.toLowerCase() === String(value).toLowerCase()
  );

  return matched || 'All';
};

export default function Menu() {
  const router = useRouter();
  const { isDark } = useTheme();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const category = useMemo(() => {
    if (!router.isReady) return 'All';
    return normaliseCategory(router.query.category);
  }, [router.isReady, router.query.category]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to load products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const productCategory = product.category || '';
      const productName = product.name || '';

      const matchesCategory =
        category === 'All' ||
        productCategory.toLowerCase() === category.toLowerCase();

      const matchesSearch =
        !search.trim() ||
        productName.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  const handleCategoryChange = (selectedCategory) => {
    const nextQuery =
      selectedCategory === 'All'
        ? {}
        : { category: selectedCategory.toLowerCase() };

    router.push(
      {
        pathname: '/menu',
        query: nextQuery,
      },
      undefined,
      { shallow: true }
    );
  };

  if (loading) {
    return <LoadingSpinner text="Loading delicious treats..." />;
  }

  return (
    <>
      <Head>
        <title>Menu - Crumbly Heaven</title>
      </Head>

      <main className={`${styles.menu} ${isDark ? styles.dark : styles.light}`}>
        <section className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Freshly Curated Menu
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
          >
            Our Menu
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
          >
            Browse pastries, chips, cakes, drinks and snacks. Pick your favourites
            and send your order through WhatsApp at checkout.
          </motion.p>
        </section>

        <section className={styles.filters}>
          <div className={styles.searchBar}>
            <Search size={20} />
            <input
              placeholder="Search menu..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className={styles.categoryPanel}>
            <span>
              <SlidersHorizontal size={16} />
              Categories
            </span>

            <div className={styles.categories}>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? styles.active : ''}
                  onClick={() => handleCategoryChange(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {filtered.length > 0 ? (
          <div className={styles.grid}>
            <AnimatePresence mode="popLayout">
              {filtered.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ delay: index * 0.04 }}
                >
                  <ProductCard product={product} onAdd={addToCart} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className={styles.noResults}>
            <h3>No products found</h3>
            <p>
              {products.length === 0
                ? 'Your menu is empty for now. Products added from the admin dashboard will appear here.'
                : 'Try another category or search term.'}
            </p>
          </div>
        )}
      </main>
    </>
  );
}