import { MoonIcon, SunIcon } from "lucide-react";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export const Navbar = () => {
  const { theme, ToggleTheme } = useContext(ThemeContext);

  return (
    <nav
      className={`p-4 flex justify-between  w-full  ${
        theme ? "bg-gray-400 text-black" : "bg-gray-900 text-white"
      }`}
    >
      <h1 className="text-xl text-bold">My App</h1>
      <button
        onClick={ToggleTheme}
        className="rounded-full px-4 py-2 border border-current"
      >
        {theme ? <SunIcon className="text-black" /> : <MoonIcon />}
      </button>
    </nav>
  );
};
