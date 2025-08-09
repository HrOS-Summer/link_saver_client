import { create } from "zustand";

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
    root.setAttribute("data-theme", "dark"); // For Tailwind/DaisyUI
  } else {
    root.classList.remove("dark");
    root.setAttribute("data-theme", "light"); // For Tailwind/DaisyUI
  }
  localStorage.setItem("theme", theme);
}

export const useThemeStore = create((set, get) => ({
  theme: localStorage.getItem("theme") || "light",
  setTheme: (theme) => {
    set({ theme });
    applyTheme(theme);
  },
  toggleTheme: () => {
    const current = get().theme;
    const next = current === "light" ? "dark" : "light";
    set({ theme: next });
    applyTheme(next);
  },
}));
