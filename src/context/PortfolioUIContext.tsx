import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

interface PortfolioUIContextValue {
  isCommandOpen: boolean;
  isResumeOpen: boolean;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const defaultContextValue: PortfolioUIContextValue = {
  isCommandOpen: false,
  isResumeOpen: false,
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

  // Global Ctrl+K / Cmd+K shortcut listener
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
      openCommandPalette,
      openResumeModal,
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
