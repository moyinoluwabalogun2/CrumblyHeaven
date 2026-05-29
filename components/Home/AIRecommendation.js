import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Cake, Beef, Cookie, Croissant } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import styles from './Home.module.css';

export default function AIRecommendation() {
  const { isDark } = useTheme();
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [typing, setTyping] = useState(false);

  const generateResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('sweet') || q.includes('cake') || q.includes('dessert')) {
      return 'You sound like you want something soft, rich and sweet. Check the cakes or sweet pastries section for something creamy and comforting.';
    }

    if (q.includes('savory') || q.includes('meat') || q.includes('pie')) {
      return 'You may enjoy something warm and savoury. The pastries and snacks section should have better options for that kind of craving.';
    }

    if (q.includes('quick') || q.includes('snack') || q.includes('hungry')) {
      return 'For a quick bite, start with the snacks or chips section. They are usually the best pick when you want something fast and filling.';
    }

    if (q.includes('drink') || q.includes('thirsty')) {
      return 'A drink would go nicely with your order. Visit the drinks section and pair it with a pastry or snack.';
    }

    return 'Nice craving. I would suggest browsing the menu categories and picking based on whether you want something sweet, savoury, crispy or refreshing.';
  };

  const handleSubmit = () => {
    if (!input.trim()) return;

    setTyping(true);
    setResponse('');

    setTimeout(() => {
      setResponse(generateResponse(input));
      setTyping(false);
    }, 900);
  };

  const suggestions = [
    { label: 'Sweet', value: 'I want something sweet', Icon: Cake },
    { label: 'Savoury', value: 'I want something savoury', Icon: Beef },
    { label: 'Quick Bite', value: 'I want a quick snack', Icon: Cookie },
    { label: 'Pastry', value: 'I want a fresh pastry', Icon: Croissant },
  ];

  return (
    <section className={`${styles.aiSection} ${isDark ? styles.dark : styles.light}`}>
      <motion.div
        className={styles.aiContainer}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className={styles.aiCard}>
          <div className={styles.aiHeader}>
            <div className={styles.aiIcon}>
              <Sparkles size={28} />
            </div>
            <span className={styles.subtitle}>Craving Assistant</span>
            <h2>Not sure what to order?</h2>
            <p>Tell us what you feel like eating, and we’ll guide you to the right menu category.</p>
          </div>

          <div className={styles.aiInput}>
            <Sparkles size={19} />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="E.g. I want something sweet..."
            />
            <button type="button" onClick={handleSubmit}>
              <Send size={18} />
            </button>
          </div>

          <div className={styles.aiSuggestions}>
            {suggestions.map((item) => (
              <button key={item.label} type="button" onClick={() => setInput(item.value)}>
                <item.Icon size={14} />
                {item.label}
              </button>
            ))}
          </div>

          {(typing || response) && (
            <motion.div
              className={styles.aiResponse}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {typing ? (
                <div className={styles.typing}>
                  <span />
                  <span />
                  <span />
                </div>
              ) : (
                <>
                  <strong>Crumbly Assistant says:</strong>
                  <p>{response}</p>
                </>
              )}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}