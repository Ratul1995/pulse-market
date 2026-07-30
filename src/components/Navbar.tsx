import { Link } from "react-router-dom";
import { TrendingUp } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 text-white text-xl md:text-2xl font-bold"
          >
            <TrendingUp size={30} />
            <span>Pulse Market</span>
          </Link>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-sm md:text-lg">

            <Link
              to="/"
              className="text-white hover:text-yellow-300 transition duration-200"
            >
              Dashboard
            </Link>

            <Link
              to="/search"
              className="text-white hover:text-yellow-300 transition duration-200"
            >
              Search
            </Link>

            <Link
              to="/watchlist"
              className="text-white hover:text-yellow-300 transition duration-200"
            >
              Watchlist
            </Link>

            <Link
              to="/news"
              className="text-white hover:text-yellow-300 transition duration-200"
            >
              News
            </Link>

            <Link
              to="/ai"
              className="text-white hover:text-yellow-300 transition duration-200"
            >
              AI
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;