import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      onClick={toggleTheme}
      className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
        darkMode ? "bg-gray-600 justify-end" : "bg-yellow-300 justify-start"
      }`}
    >
      {darkMode ? (
        <MoonIcon className="w-6 h-6 text-white" />
      ) : (
        <SunIcon className="w-6 h-6 text-white" />
      )}
    </div>
  );
};

export default ThemeToggle;
