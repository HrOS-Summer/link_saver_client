import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "../stores/useThemeStore";
import { useAuthStore } from "../stores/useAuthStore";

export default function Navbar() {
  const { theme, toggleTheme } = useThemeStore();
  const { displayName, logout } = useAuthStore();
  const firstName = displayName?.split(" ")[0] ?? "";

  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow flex items-center justify-between px-6 py-3">
      <div className="flex items-center space-x-3">
        <span className="font-bold text-xl text-blue-600 tracking-tighter">
          <span className="bg-blue-600 text-white py-1 px-2 rounded mr-1">LS</span>
          Link Saver
        </span>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          )}
        </button>
        <span className="font-medium text-gray-700 dark:text-gray-100">{firstName}</span>
        <button
          className="ml-2 px-4 py-1 rounded bg-gray-700 text-white hover:bg-red-600 transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
