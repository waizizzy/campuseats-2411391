import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue, enabled = true) {
  function readValue() {
    if (!enabled) return initialValue;

    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  }

  const [stored, setStored] = useState(() => ({
    key,
    value: readValue(),
  }));

  // Load the correct preference when the user or key changes.
  const value = stored.key === key ? stored.value : readValue();

  useEffect(() => {
    setStored({ key, value: readValue() });
  }, [key, enabled]);

  // Save only when persistence is enabled.
  useEffect(() => {
    if (!enabled || stored.key !== key) return;

    try {
      localStorage.setItem(key, JSON.stringify(stored.value));
    } catch {
      // Keep working in memory if storage is unavailable.
    }
  }, [key, enabled, stored]);

  function setValue(nextValue) {
    setStored((previous) => ({
      key,
      value:
        typeof nextValue === "function"
          ? nextValue(previous.key === key ? previous.value : readValue())
          : nextValue,
    }));
  }

  return [value, setValue];
}
