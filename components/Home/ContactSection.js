import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { FaInstagram, FaTiktok, FaFacebookF } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

export default function ContactSection() {
  const { isDark } = useTheme();
  const [status, setStatus] = useState('');

  const contacts = [
    { Icon: Phone, label: 'Phone', value: '+234 801 234 5678' },
    { Icon: Mail, label: 'Email', value: 'hello@crumblyheaven.com' },
    { Icon: MapPin, label: 'Location', value: '123 Bakery Street, Lagos' },
    { Icon: Clock, label: 'Opening Hours', value: 'Mon - Sun: 7:00 AM - 9:00 PM' },
  ];

  const socials = [
    {
      Icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/2349064097405?text=Hello%20Crumbly%20Heaven,%20I%20would%20like%20to%20make%20an%20enquiry.',
      color: '#25D366',
    },
    { Icon: FaInstagram, label: 'Instagram', href: '#', color: '#E4405F' },
    { Icon: FaTiktok, label: 'TikTok', href: '#', color: isDark ? '#ffffff' : '#111111' },
    { Icon: FaFacebookF, label: 'Facebook', href: '#', color: '#1877F2' },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('EmailJS is not configured yet.');
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, e.currentTarget, publicKey);
      e.currentTarget.reset();
      setStatus('Message sent successfully.');
    } catch {
      setStatus('Message failed. Please try WhatsApp instead.');
    }
  };

  return (
    <section className={`${styles.contact} ${isDark ? styles.dark : styles.light}`} id="contact">
      <div className={styles.contactContainer}>
        <motion.div
          className={styles.contactInfo}
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className={styles.subtitle}>Get In Touch</span>
          <h2>Contact Us</h2>
          <p>Questions, custom orders, feedback or event enquiries? Send us a message.</p>

          <div className={styles.contactDetails}>
            {contacts.map((item, index) => (
              <motion.div
                key={item.label}
                className={styles.contactItem}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className={styles.contactIcon}>
                  <item.Icon size={20} />
                </div>
                <div>
                  <h4>{item.label}</h4>
                  <p>{item.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className={styles.socialLinks}>
            <h4>Follow or Message Us</h4>
            <div className={styles.socialIcons}>
              {socials.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialIcon}
                  style={{ '--social-color': social.color }}
                  whileHover={{ y: -3 }}
                >
                  <social.Icon size={17} />
                  {social.label}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.form
          className={styles.contactForm}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Send a Message</h3>

          <div className={styles.formGrid}>
            <input name="name" placeholder="Your name" required />
            <input name="email" type="email" placeholder="Email address" required />
          </div>

          <input name="subject" placeholder="Subject" required />
          <textarea name="message" rows="5" placeholder="Write your message..." required />

          <button type="submit" className={styles.formButton}>
            Send Message <Send size={17} />
          </button>

          {status && <p className={styles.formStatus}>{status}</p>}

          <div className={styles.map}>
            <div className={styles.mapPlaceholder}>
              <MapPin size={34} />
              <h4>123 Bakery Street, Lagos</h4>
              <p>Google Maps embed can be added here later.</p>
            </div>
          </div>
        </motion.form>
      </div>
    </section>
  );
}