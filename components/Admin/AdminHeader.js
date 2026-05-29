import { Plus, LogOut } from 'lucide-react';
import styles from './Admin.module.css';

export default function AdminHeader({ onAdd, onLogout }) {
  return (
    <div className={styles.header}>
      <div>
        <h1>Product Management</h1>
        <p>Manage your menu items</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.addBtn} onClick={onAdd}><Plus size={18} /> Add Product</button>
        <button className={styles.logoutBtn} onClick={onLogout}><LogOut size={18} /> Logout</button>
      </div>
    </div>
  );
}