"use client";

// Browser behaviour ported from the old assets/main.js.
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { shouldRedirectToSavedLanguage } from "@/lib/language";
import { revealDelay } from "@/lib/motion";
import { alternatePath } from "@/lib/site";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el) {
  const raw = el.textContent.trim();
  if (!/^\d+$/.test(raw) || reducedMotion()) return;
  let start = null;
  const frame = (time) => {
    start ??= time;
    const k = Math.min((time - start) / 1400, 1);
    el.textContent = String(Math.round(Number(raw) * (1 - Math.pow(1 - k, 3)))).padStart(raw.length, "0");
    if (k < 1) requestAnimationFrame(frame);
  };
  el.textContent = "0".padStart(raw.length, "0");
  requestAnimationFrame(frame);
}

export default function SiteEffects({ lang }) {
  const pathname = usePathname();
  const router = useRouter();

  // Language memory: runs once per full page load.
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("kpr-lang");
      const alreadyRedirected = Boolean(sessionStorage.getItem("kpr-redir"));
      if (shouldRedirectToSavedLanguage({ currentLang: lang, savedLang, alreadyRedirected })) {
        sessionStorage.setItem("kpr-redir", "1");
        window.location.replace(alternatePath(window.location.pathname, savedLang));
      } else if (!savedLang) {
        localStorage.setItem("kpr-lang", lang);
      }
    } catch {
      // storage can be blocked (private mode); the site works without it
    }
  }, [lang]);

  // Remember an explicit language choice, and fade out before changing page.
  useEffect(() => {
    let timer;
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      if (link.dataset.setlang) {
        try {
          localStorage.setItem("kpr-lang", link.dataset.setlang);
        } catch {}
      }
      const modified = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      const href = link.getAttribute("href");
      if (modified || link.target || !href.startsWith("/") || reducedMotion()) return;
      // same page (including #anchors): let Next handle it, otherwise the page would stay faded out
      if (link.pathname === window.location.pathname) return;
      event.preventDefault(); // next/link skips its own navigation when this is set
      document.body.classList.add("leaving");
      clearTimeout(timer);
      timer = setTimeout(() => router.push(href), 300);
    };
    const restore = () => document.body.classList.remove("leaving");
    window.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", restore);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", restore);
    };
  }, [router]);

  // Card spotlight follows the mouse. One delegated listener covers every page.
  useEffect(() => {
    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const card = event.target.closest?.(".ucard");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  // Everything bound to page content has to be re-attached after each navigation.
  useEffect(() => {
    const cleanups = [];
    const still = reducedMotion();
    const listen = (name, fn) => {
      window.addEventListener(name, fn, { passive: true });
      cleanups.push(() => window.removeEventListener(name, fn));
    };

    if (document.body.classList.contains("leaving")) {
      document.body.classList.remove("leaving");
      document.body.style.animation = "none";
      void document.body.offsetHeight; // restart the fade-in
      document.body.style.animation = "";
    }

    const title = document.querySelector("[data-lines]");
    if (title) {
      const timer = setTimeout(() => title.classList.add("in"), 60);
      cleanups.push(() => clearTimeout(timer));
    }

    const siblings = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("in");
          target.querySelectorAll(".num").forEach(countUp);
          if (target.classList.contains("num")) countUp(target);
          observer.unobserve(target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      const index = siblings.get(el.parentElement) || 0;
      siblings.set(el.parentElement, index + 1);
      el.style.setProperty("--d", `${revealDelay(index)}s`);
      observer.observe(el);
    });
    cleanups.push(() => observer.disconnect());

    const hero = document.querySelector("[data-parallax]");
    if (hero && !still) {
      let frame = 0;
      const move = () => {
        frame ||= requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, window.innerHeight);
          hero.style.transform = `translate3d(0,${y * 0.18}px,0) scale(1.08)`;
          frame = 0;
        });
      };
      listen("scroll", move);
      move();
      cleanups.push(() => cancelAnimationFrame(frame));
    }

    const timeline = document.querySelector("[data-itl]");
    const fill = timeline?.querySelector(".itl-fill");
    if (fill) {
      if (still) fill.style.setProperty("--p", 1);
      else {
        const progress = () => {
          const box = timeline.getBoundingClientRect();
          const vh = window.innerHeight;
          fill.style.setProperty("--p", Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (box.height + vh * 0.3))));
        };
        listen("scroll", progress);
        listen("resize", progress);
        progress();
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
