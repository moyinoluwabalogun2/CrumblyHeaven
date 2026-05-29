import { CartProvider } from '../context/CartContext';
import { ThemeProvider } from '../context/ThemeContext';
import Layout from '../components/Layout/Layout';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <CartProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </CartProvider>
    </ThemeProvider>
  );
}