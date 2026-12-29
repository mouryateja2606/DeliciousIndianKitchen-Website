"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const ORDER_ONLINE_URL = "https://deliciousindiankitchen.online-karte.com/";
export const PROMO_CODE = "DELIC";
const STORAGE_KEY = "dik-order-promo-dismissed";

export function OrderPromoPopup() {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!window.sessionStorage.getItem(STORAGE_KEY)) {
        timer = setTimeout(() => setIsVisible(true), 1200);
      }
    } catch {
      timer = setTimeout(() => setIsVisible(true), 1200);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  const close = () => {
    setIsVisible(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage unavailable (e.g. private mode) — closing for this render is enough.
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const isDe = language === "de";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10001] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={isDe ? "Online-Bestellung Aktion" : "Online ordering promotion"}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="bg-zinc-900 border border-gold/30 p-8 rounded-2xl max-w-md w-full text-center relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
              type="button"
              aria-label={isDe ? "Schließen" : "Close"}
            >
              <X size={24} />
            </button>

            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center border border-gold/30">
                <ShoppingBag className="w-8 h-8 text-gold" />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 leading-snug">
              {isDe ? (
                <>
                  €10 RABATT AUF IHRE NÄCHSTEN 3 BESTELLUNGEN MIT DEM CODE:{" "}
                  <span className="text-gold">{PROMO_CODE}</span>
                </>
              ) : (
                <>
                  GET €10 OFF YOUR NEXT 3 ORDERS WITH THE CODE:{" "}
                  <span className="text-gold">{PROMO_CODE}</span>
                </>
              )}
            </h3>

            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {isDe
                ? "Sie können ihn am Ende des Bestellvorgangs einlösen, indem Sie ihn unter „Rabattcode eingeben“ eingeben."
                : "You can redeem it at the end of the checkout process by entering it under “Enter discount code”."}
            </p>

            <button
              onClick={copyCode}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-2.5 mb-6 rounded-full border border-dashed border-gold/60 text-gold font-bold tracking-[0.2em] hover:bg-gold/10 transition-colors"
              aria-label={isDe ? `Code ${PROMO_CODE} kopieren` : `Copy code ${PROMO_CODE}`}
            >
              {PROMO_CODE}
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span className="text-xs font-medium normal-case tracking-normal">
                {copied ? (isDe ? "Kopiert!" : "Copied!") : isDe ? "Kopieren" : "Copy"}
              </span>
            </button>

            <a
              href={ORDER_ONLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full px-8 py-3.5 rounded-full bg-gradient-to-r from-gold via-yellow-400 to-gold text-black font-bold text-sm uppercase tracking-wider shadow-lg hover:scale-[1.02] transition-all duration-300"
              onClick={close}
            >
              {isDe ? "Online Bestellen" : "Order Online"}
            </a>

            <button
              onClick={close}
              type="button"
              className="mt-4 text-white/50 hover:text-white text-sm transition-colors"
            >
              {isDe ? "Vielleicht später" : "Maybe later"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
