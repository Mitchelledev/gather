import { Link, NavLink } from "react-router-dom";

const navClass = ({ isActive }) =>
  `px-3 py-2 text-sm rounded-lg ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:text-slate-900"
  }`;

export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="text-lg font-semibold text-slate-900">
          Gather
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={navClass}>Browse</NavLink>
          <NavLink to="/saved" className={navClass}>Saved</NavLink>
          <NavLink to="/calendar" className={navClass}>Calendar</NavLink>
        </nav>
        <Link
          to="/create"
          className="px-4 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Create event
        </Link>
      </div>
    </header>
  );
}