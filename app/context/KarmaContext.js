"use client";
import { createContext, useContext, useState } from "react";

const KarmaContext = createContext();

export function KarmaProvider({ children }) {
  const [metrics, setMetrics] = useState({
    aggression: 0, // Agressivité envers le bot
    compliance: 0, // Obéissance aveugle
    coldness: 0, // Manque d'empathie humaine
  });
  const [history, setHistory] = useState([]);

  const updateMetrics = (type, value, text) => {
    setHistory((prev) => [...prev, text]);
    setMetrics((prev) => ({
      ...prev,
      [type]: prev[type] + value,
    }));
  };

  return (
    <KarmaContext.Provider value={{ metrics, history, updateMetrics }}>
      {children}
    </KarmaContext.Provider>
  );
}

export const useKarma = () => useContext(KarmaContext);
