import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const AppContext = createContext(null);

const THEME_STORAGE_KEY = 'mk-theme';

const INITIAL_TOAST = {
  isVisible: false,
  title: '',
  message: '',
};

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';

  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  if (document.documentElement.classList.contains('dark')) {
    return 'dark';
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [toast, setToast] = useState(INITIAL_TOAST);
  const [prefilledService, setPrefilledService] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isVisible: false }));
  }, []);

  const showToast = useCallback(
    (titleOrPayload, messageArg) => {
      const nextTitle =
        typeof titleOrPayload === 'object' && titleOrPayload !== null
          ? (titleOrPayload.title ?? '')
          : (titleOrPayload ?? '');
      const nextMessage =
        typeof titleOrPayload === 'object' && titleOrPayload !== null
          ? (titleOrPayload.message ?? '')
          : (messageArg ?? '');

      setToast({
        isVisible: true,
        title: nextTitle,
        message: nextMessage,
      });

      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }

      toastTimerRef.current = setTimeout(() => {
        hideToast();
      }, 5000);
    },
    [hideToast]
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const clearPrefilledService = useCallback(() => {
    setPrefilledService('');
  }, []);

  const selectServiceAndGoContact = useCallback((serviceValue) => {
    if (serviceValue) {
      setPrefilledService(serviceValue);
    }

    const targetHash = '#/#lien-he';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
      return;
    }

    const contactEl = document.getElementById('lien-he');
    if (contactEl) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      contactEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, []);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      toast,
      showToast,
      hideToast,
      prefilledService,
      setPrefilledService,
      clearPrefilledService,
      selectServiceAndGoContact,
    }),
    [
      theme,
      toggleTheme,
      toast,
      showToast,
      hideToast,
      prefilledService,
      clearPrefilledService,
      selectServiceAndGoContact,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

export const useApp = useAppContext;
