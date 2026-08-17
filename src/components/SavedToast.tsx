"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

let showSavedToast: () => void;

export function triggerSavedToast() {
  showSavedToast?.();
}

export default function SavedToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    showSavedToast = () => {
      setVisible(true);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-800 border border-gray-700 shadow-lg"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-emerald-400"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span className="text-xs font-medium text-gray-200">Saved</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
