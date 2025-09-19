import { useEffect, useState } from "react";

const STORAGE_EVENT = "portal:storage:update";

export function useLocalStorageWatcher(key, onChange) {
  useEffect(() => {
    const handler = (e) => {
      if (e.detail && e.detail.key === key) {
        onChange(e.detail.value);
      }
    };
    window.addEventListener(STORAGE_EVENT, handler);
    return () => window.removeEventListener(STORAGE_EVENT, handler);
  }, [key, onChange]);
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch (e) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key, value } }));
    } catch (e) {
    }
  }, [key, value]);

  return [value, setValue];
}


