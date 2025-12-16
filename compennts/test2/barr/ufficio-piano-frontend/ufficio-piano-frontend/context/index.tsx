'use client';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';
import { ToastProvider } from './ToastProvider';

type AppContextProps = {
  userMailContext: string;
  setUserMail: (userMailContext: string) => void;
};

const AppContext = createContext<AppContextProps>({
  userMailContext: '',
  setUserMail: () => {},
});

export function AppWrapper({ children }: { children: React.ReactNode }) {
  const [userMailContext, setUserMail] = useState('');
  /*  const pathname = usePathname(); */

  /*   useEffect(() => {
    setTitle("");
  }, [pathname]); */

  return (
    <AppContext.Provider value={{ userMailContext, setUserMail }}>
      <ToastProvider>{children}</ToastProvider>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
