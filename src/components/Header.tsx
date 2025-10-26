import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <span className="relative text-2xl font-bold text-gray-900 tracking-tight lowercase">
              <span className="absolute -top-1 left-0 w-2 h-2 bg-red-500 rounded-sm"></span>
              <span className="ml-3">allali</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a href="https://www.allali.ma/" className="text-gray-700 hover:text-red-500 transition-colors font-medium text-sm uppercase tracking-wide">
              Accueil
            </a>
            <a href="https://www.allali.ma/" className="text-gray-700 hover:text-red-500 transition-colors font-medium text-sm uppercase tracking-wide">
              Projets
            </a>
            <a href="https://www.allali.ma/" className="text-gray-700 hover:text-red-500 transition-colors font-medium text-sm uppercase tracking-wide">
              Actualités
            </a>
            <a href="https://www.allali.ma/" className="text-gray-700 hover:text-red-500 transition-colors font-medium text-sm uppercase tracking-wide">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
