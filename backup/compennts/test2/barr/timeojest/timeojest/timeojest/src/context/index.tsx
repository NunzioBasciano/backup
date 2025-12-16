"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

type AppContextProps = {
  titleContext: string;
  setTitle: (titleContext: string) => void;
};

const AppContext = createContext<AppContextProps>({
  titleContext: "",
  setTitle: () => {},
});

export function AppWrapper({ children }: { children: React.ReactNode }) {
  const [titleContext, setTitle] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    setTitle("");
  }, [pathname]);

  return (
    <AppContext.Provider value={{ titleContext, setTitle }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
