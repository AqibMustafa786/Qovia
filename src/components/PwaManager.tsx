"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { QoviaLogo } from "./QoviaLogo";
import { PREMIUM_EASE } from "./MotionPrimitives";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Register Service Worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .catch(() => {
          // Ignore registration errors in restricted dev contexts
        });
    }

    let promptEvent: BeforeInstallPromptEvent | null = null;
    let heroCtaExited = false;
    let observer: IntersectionObserver | null = null;

    const showIfReady = () => {
      if (!promptEvent || !heroCtaExited) return;
      if (sessionStorage.getItem("qovia_pwa_dismissed") === "1") return;
      setVisible(true);
    };

    const isDesktopOrTablet = window.matchMedia("(min-width: 768px)").matches;
    const ctaEl =
      document.getElementById(
        isDesktopOrTablet ? "hero-cta-group" : "hero-cta-group-mobile"
      ) || document.getElementById("hero-cta-group");
    if (ctaEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          // Eligible only once Hero CTA has completely exited above the viewport
          heroCtaExited = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
          if (heroCtaExited) {
            showIfReady();
          }
        },
        { threshold: 0 }
      );
      observer.observe(ctaEl);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
      showIfReady();
    };

    const handleInstalled = () => {
      setVisible(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
      observer?.disconnect();
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem("qovia_pwa_dismissed", "1");
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setVisible(false);
    }
    setDeferredPrompt(null);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.45, ease: PREMIUM_EASE }}
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:max-w-sm"
        >
          <div className="glass-card rounded-[24px] p-3.5 sm:p-4 shadow-[0_24px_55px_-16px_rgba(27,32,28,0.28)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#6B7D5C] flex items-center justify-center shrink-0 shadow-sm">
                <QoviaLogo size={22} variant="white" showWordmark={false} />
              </div>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#1B201C] truncate">
                  Install QOVIA App
                </p>
                <p className="text-[11.5px] text-[#6E7570] truncate">
                  Fast, offline-ready experience
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6B7D5C] hover:bg-[#5d6e4f] text-white text-[12.5px] font-semibold px-3.5 py-2 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Install
              </button>
              <button
                type="button"
                aria-label="Dismiss install prompt"
                onClick={handleDismiss}
                className="w-8 h-8 rounded-full bg-[#F2F3F5]/80 hover:bg-[#E2E5E1] text-[#6E7570] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
