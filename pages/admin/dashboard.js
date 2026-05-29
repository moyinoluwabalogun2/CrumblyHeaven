import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '../../lib/firebase';
import {
  getAllProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../../lib/products';
import { logoutAdmin } from '../../lib/auth';
import { useTheme } from '../../context/ThemeContext';

import AdminHeader from '../../components/Admin/AdminHeader';
import ProductTable from '../../components/Admin/ProductTable';
import ProductForm from '../../components/Admin/ProductForm';
import Modal from '../../components/UI/Modal';
import LoadingSpinner from '../../components/UI/LoadingSpinner';

import styles from '../../styles/Admin.module.css';

export default function Dashboard() {
  const router = useRouter();
  const { isDark } = useTheme();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchProducts = useCallback(async () => {
    try {
      const data = await getAllProducts();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push('/admin/login');
        return;
      }

      fetchProducts();
    });

    return () => unsubscribe();
  }, [router, fetchProducts]);

  const handleAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditing(product);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;

    await deleteProduct(id);
    await fetchProducts();
  };

  const handleLogout = async () => {
    await logoutAdmin();
    router.push('/admin/login');
  };

  const handleSave = async (data) => {
    if (editing) {
      await updateProduct(editing.id, data);
    } else {
      await addProduct(data);
    }

    setShowForm(false);
    setEditing(null);
    await fetchProducts();
  };

  if (loading) {
    return <LoadingSpinner text="Loading dashboard..." />;
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - Crumbly Heaven</title>
      </Head>

      <main
        className={`${styles.dashboardPage} ${
          isDark ? styles.dark : styles.light
        }`}
      >
        <div className={styles.dashboardContainer}>
          <AdminHeader onAdd={handleAdd} onLogout={handleLogout} />

          <ProductTable
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        <Modal isOpen={showForm} onClose={() => setShowForm(false)}>
          <ProductForm
            product={editing}
            onSave={handleSave}
            onCancel={() => setShowForm(false)}
          />
        </Modal>
      </main>
    </>
  );
}