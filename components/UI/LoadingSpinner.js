import { motion } from 'framer-motion';
import { Croissant } from 'lucide-react';
import styles from './UI.module.css';

export default function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className={styles.spinner}>
      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}>
        <Croissant size={40} color="var(--primary)" />
      </motion.div>
      <p>{text}</p>
    </div>
  );
}