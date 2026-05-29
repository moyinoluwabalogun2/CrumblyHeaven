import styles from './UI.module.css';

export default function Button({ children, variant='primary', onClick, className, ...props }) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${className || ''}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}