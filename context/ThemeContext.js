import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from 'react';

const ThemeContext = createContext();

const getSnapshot = () => {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem('theme') !== 'light';
};

const getServerSnapshot = () => true;

const subscribe = (callback) => {
  if (typeof window === 'undefined') return () => {};

  window.addEventListener('storage', callback);
  window.addEventListener('themechange', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('themechange', callback);
  };
};

export const ThemeProvider = ({ children }) => {
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.body.className = theme;
  }, [isDark]);

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    window.dispatchEvent(new Event('themechange'));
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);