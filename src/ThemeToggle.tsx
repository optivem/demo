import { useState } from "react";

// Light by default; dark is opt-in and kept in localStorage ("demo-theme"). index.html applies it before first paint.
const KEY = "demo-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
  const flip = () => {
    const next = !dark;
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem(KEY, next ? "dark" : "light"); } catch { /* storage blocked: this page view only */ }
    setDark(next);
  };
  return (
    <button type="button" aria-pressed={dark} aria-label="Dark theme" title="Dark theme" onClick={flip}
      className="inline-grid size-11 flex-none cursor-pointer place-items-center rounded-lg border border-(--t-border) bg-transparent text-lg text-(--t-ink) hover:border-(--t-link) hover:text-(--t-link)">
      <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
    </button>
  );
}
