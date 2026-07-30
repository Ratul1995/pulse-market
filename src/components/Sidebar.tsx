import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
    }`;

  return (
    <aside className="hidden md:flex w-64 min-h-screen bg-white border-r shadow-md flex-col">

      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold text-blue-700">
          📊 Pulse Market
        </h2>
      </div>

      <nav className="flex flex-col p-5 gap-3 flex-1">

        <NavLink to="/" className={linkClass}>
          <span className="text-xl">🏠</span>
          Dashboard
        </NavLink>

        <NavLink to="/search" className={linkClass}>
          <span className="text-xl">🔍</span>
          Search Stocks
        </NavLink>

        <NavLink to="/watchlist" className={linkClass}>
          <span className="text-xl">⭐</span>
          Watchlist
        </NavLink>

        <NavLink to="/news" className={linkClass}>
          <span className="text-xl">📰</span>
          Market News
        </NavLink>

        <NavLink to="/ai" className={linkClass}>
          <span className="text-xl">🤖</span>
          AI Assistant
        </NavLink>

      </nav>

      <div className="p-5 border-t text-center text-sm text-gray-500">
        © 2026 Pulse Market
      </div>

    </aside>
  );
};

export default Sidebar;