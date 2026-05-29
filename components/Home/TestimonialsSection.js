import { motion } from 'framer-motion';
import { Star, Quote, User } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Regular Customer',
    text: 'Best meat pie I’ve tasted. The crust is perfectly flaky, and the filling is so generous.',
  },
  {
    name: 'Mike Adewale',
    role: 'Food Enthusiast',
    text: 'Fast service, fresh pastries, and their chocolate cake is absolutely divine.',
  },
  {
    name: 'Chioma Okafor',
    role: 'Verified Buyer',
    text: 'I ordered for my daughter’s birthday, and everyone loved the cupcakes.',
  },
  {
    name: 'David Emmanuel',
    role: 'First-time Customer',
    text: 'I was skeptical about ordering pastries online, but Crumbly Heaven exceeded my expectations.',
  },
];

export default function TestimonialsSection() {
  const { isDark } = useTheme();

  return (
    <section className={`${styles.testimonials} ${isDark ? styles.dark : styles.light}`}>
      <div className={styles.sectionHeader}>
        <motion.span className={styles.subtitle}>Testimonials</motion.span>
        <motion.h2>What Our Customers Say</motion.h2>
        <motion.p>Simple words from food lovers who enjoy fresh, comforting bites.</motion.p>
      </div>

      <div className={styles.testimonialGrid}>
        {testimonials.map((item, index) => (
          <motion.div
            key={item.name}
            className={`${styles.testimonialCard} ${isDark ? styles.dark : styles.light}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -6 }}
          >
            <Quote size={26} className={styles.quoteIcon} />

            <div className={styles.stars}>
              {[...Array(5)].map((_, starIndex) => (
                <Star key={starIndex} size={16} fill="#FFD166" color="#FFD166" />
              ))}
            </div>

            <p>{item.text}</p>

            <div className={styles.author}>
              <div className={styles.avatar}>
                <User size={21} />
              </div>
              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}