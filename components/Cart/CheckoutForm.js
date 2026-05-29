import { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import styles from '../../styles/Cart.module.css';

export default function CheckoutForm({ onSubmit, onBack }) {
  const [form, setForm] = useState({
    name: '',
    deliveryMethod: 'Delivery',
    address: '',
    specialInstructions: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <form className={styles.checkoutForm} onSubmit={handleSubmit}>
      <button type="button" className={styles.formBackBtn} onClick={onBack}>
        <ArrowLeft size={15} />
        Back to summary
      </button>

      <h2>Order Details</h2>

      <label>
        Name *
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Your name"
        />
      </label>

      <label>
        Delivery Method
        <select
          name="deliveryMethod"
          value={form.deliveryMethod}
          onChange={handleChange}
        >
          <option>Delivery</option>
          <option>Pickup</option>
        </select>
      </label>

      {form.deliveryMethod === 'Delivery' && (
        <label>
          Address *
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Delivery address"
          />
        </label>
      )}

      <label>
        Special Instructions
        <textarea
          name="specialInstructions"
          value={form.specialInstructions}
          onChange={handleChange}
          placeholder="Any note for your order?"
        />
      </label>

      <button type="submit" className={styles.whatsappBtn}>
        <MessageCircle size={18} />
        Order via WhatsApp
      </button>
    </form>
  );
}