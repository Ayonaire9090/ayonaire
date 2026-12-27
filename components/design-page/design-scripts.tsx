"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __AY_ROUTES?: Record<string, string | null>;
    __ayDesignRoot?: HTMLElement;
  }
}

/**
 * Runs a design page's own scripts (tabs, carousels, pop-ups, calculators, FAQ search…) once its markup is on screen.
 * They are plain scripts that share globals, so they are added in their original order and run once per page load.
 */
export function DesignScripts({ scripts, routes }: { scripts: string[]; routes: Record<string, string | null> }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("[data-design-root]");
    if (!root) return;
    // React may run this twice in development on the same markup: only start once.
    if (window.__ayDesignRoot === root) return;
    // Arriving from another design page without a full load: their globals already exist, so reload cleanly.
    if (window.__ayDesignRoot) {
      window.location.reload();
      return;
    }
    window.__ayDesignRoot = root;
    window.__AY_ROUTES = routes;

    const html = document.documentElement;
    const previousPadding = html.style.scrollPaddingTop;
    html.style.scrollPaddingTop = "84px";

    for (const src of scripts) {
      const el = document.createElement("script");
      el.src = src;
      el.async = false; // keep the original order
      document.body.appendChild(el);
    }

    return () => {
      html.style.scrollPaddingTop = previousPadding;
      document.body.classList.remove("lock", "mlock", "mdark");
    };
  }, [scripts, routes]);

  return null;
}
