"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type RegistrationContextValue = {
  isOpen: boolean;
  /** Which button opened the form, sent along with the registration for tracking. */
  source: string;
  open: (source: string) => void;
  close: () => void;
};

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

export function RegistrationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("page");

  const open = useCallback((from: string) => {
    setSource(from);
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <RegistrationContext.Provider value={{ isOpen, source, open, close }}>
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error("useRegistration must be used inside <RegistrationProvider>");
  return ctx;
}
