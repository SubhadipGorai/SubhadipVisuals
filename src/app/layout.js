"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import "./globals.css";

let lenisInstance;
let rafId;

export default function RootLayout({ children }) {
  useEffect(() => {
    lenisInstance = new Lenis({
      smooth: true,
    });

    function raf(time) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

export const getLenis = () => lenisInstance;
export const stopLenis = () => {
  if (lenisInstance) {
    cancelAnimationFrame(rafId);
    lenisInstance.stop();
  }
};
export const startLenis = () => {
  if (lenisInstance) {
    function raf(time) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    lenisInstance.start();
  }
};