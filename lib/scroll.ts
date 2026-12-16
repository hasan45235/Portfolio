import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function scrollToTop() {
  if (window.__lenis) window.__lenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export function scrollToSection(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, immediate });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}

export function scrollToElement(el: HTMLElement, immediate = false) {
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -160, immediate });
  else el.scrollIntoView({ block: "center", behavior: immediate ? "auto" : "smooth" });
}

// Freeze / unfreeze page scrolling. Counted, so two dialogs can overlap safely.
let locks = 0;

export function lockScroll() {
  if (locks++ > 0) return;
  if (window.__lenis) window.__lenis.stop();
  else document.body.style.overflow = "hidden";
}

export function unlockScroll() {
  if (locks === 0 || --locks > 0) return;
  if (window.__lenis) window.__lenis.start();
  else document.body.style.overflow = "";
}
