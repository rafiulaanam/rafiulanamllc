"use client";

import { store } from "@dropx/store";
import { Provider as ReduxProvider } from "react-redux";
import { Toaster } from "sonner";
import { createContext, useContext, useSyncExternalStore } from "react";

const themeKey = "dropx-admin-theme";
const ThemeContext = createContext({ dark: false, toggleTheme: () => {} });

function readTheme() {
  return localStorage.getItem(themeKey) === "dark";
}

function subscribe(listener: () => void) {
  window.addEventListener(themeKey, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(themeKey, listener);
    window.removeEventListener("storage", listener);
  };
}

export function useAdminTheme() {
  return useContext(ThemeContext);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const dark = useSyncExternalStore(subscribe, readTheme, () => false);
  function toggleTheme() {
    localStorage.setItem(themeKey, dark ? "light" : "dark");
    window.dispatchEvent(new Event(themeKey));
  }
  return (
    <ReduxProvider store={store}>
      <ThemeContext.Provider value={{ dark, toggleTheme }}>
        <div className={dark ? "dropx-admin dropx-dark dark" : "dropx-admin"}>
          {children}
          <Toaster position="top-right" richColors closeButton theme={dark ? "dark" : "light"} />
        </div>
      </ThemeContext.Provider>
    </ReduxProvider>
  );
}
