import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type PortfolioLocale = 'id' | 'en';

const LOCALE_STORAGE_KEY = 'mmr_locale_v1';

function readStoredLocale(): PortfolioLocale {
  if (typeof window === 'undefined') {
    return 'id';
  }
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'id';
}

interface PortfolioUIContextValue {
  isCommandOpen: boolean;
  isResumeOpen: boolean;
  locale: PortfolioLocale;
  setLocale: (locale: PortfolioLocale) => void;
  toggleLocale: () => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const defaultContextValue: PortfolioUIContextValue = {
  isCommandOpen: false,
  isResumeOpen: false,
  locale: 'id',
  setLocale: () => undefined,
  toggleLocale: () => undefined,
  openCommandPalette: () => undefined,
  closeCommandPalette: () => undefined,
  openResumeModal: () => undefined,
  closeResumeModal: () => undefined,
};

const PortfolioUIContext =
  createContext<PortfolioUIContextValue>(defaultContextValue);

export function PortfolioUIProvider({ children }: { children: ReactNode }) {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [locale, setLocaleState] = useState<PortfolioLocale>(() =>
    readStoredLocale(),
  );

  const setLocale = useCallback((nextLocale: PortfolioLocale) => {
    setLocaleState(nextLocale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = nextLocale;
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'id' ? 'en' : 'id');
  }, [locale, setLocale]);

  const openCommandPalette = useCallback(() => {
    setIsResumeOpen(false);
    setIsCommandOpen(true);
  }, []);

  const closeCommandPalette = useCallback(() => {
    setIsCommandOpen(false);
  }, []);

  const openResumeModal = useCallback(() => {
    setIsCommandOpen(false);
    setIsResumeOpen(true);
  }, []);

  const closeResumeModal = useCallback(() => {
    setIsResumeOpen(false);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsResumeOpen(false);
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      window.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, []);

  const value = useMemo<PortfolioUIContextValue>(
    () => ({
      isCommandOpen,
      isResumeOpen,
      locale,
      setLocale,
      toggleLocale,
      openCommandPalette,
      closeCommandPalette,
      openResumeModal,
      closeResumeModal,
    }),
    [
      closeCommandPalette,
      closeResumeModal,
      isCommandOpen,
      isResumeOpen,
      locale,
      openCommandPalette,
      openResumeModal,
      setLocale,
      toggleLocale,
    ],
  );

  return (
    <PortfolioUIContext.Provider value={value}>
      {children}
    </PortfolioUIContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolioUI(): PortfolioUIContextValue {
  return useContext(PortfolioUIContext);
}
