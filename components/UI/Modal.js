import { motion, AnimatePresence } from 'framer-motion';
import styles from './UI.module.css';

export default function Modal({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className={styles.overlay} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
          <motion.div className={styles.modal} initial={{scale:0.9}} animate={{scale:1}} exit={{scale:0.9}}>
            <button className={styles.closeBtn} onClick={onClose}>×</button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}