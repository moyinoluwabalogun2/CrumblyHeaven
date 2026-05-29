import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { loginAdmin } from '../../lib/auth';
import { useTheme } from '../../context/ThemeContext';
import styles from '../../styles/Admin.module.css';

export default function AdminLogin() {
  const router = useRouter();
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginAdmin(email, password);
      router.push('/admin/dashboard');
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  return (
    <>
      <Head><title>Admin Login - Crumbly Heaven</title></Head>
      <div className={`${styles.loginPage} ${isDark ? styles.dark : styles.light}`}>
        <motion.div className={styles.loginCard} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
          <div className={styles.loginLogo}>CH</div>
          <h1>Admin Login</h1>
          {error && <p className={styles.error}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
            <button type="submit">Login</button>
          </form>
        </motion.div>
      </div>
    </>
  );
}