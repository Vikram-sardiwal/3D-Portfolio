
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-10 flex justify-between items-center px-8 py-4 bg-transparent">
      <NavLink
        to="/"
        className="px-5 py-3 rounded-xl bg-white/90 backdrop-blur-md shadow-lg border border-blue-200 hover:shadow-blue-300/50 transition-all"
      >
        <p className="text-xl font-extrabold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          Vikram Sardiwal
        </p>
      </NavLink>

      <nav className="flex text-lg gap-7 font-medium">
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-white"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-white"
          }
        >
          Projects
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
