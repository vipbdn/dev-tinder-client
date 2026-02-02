import { Link } from "react-router-dom";
import Logo from "../logo/Logo";
import Search from "../search/Search";
import ProfileMenu from "../profileMenu/ProfileMenu";
import Panel from "../panel/Panel";

const Navbar = () => {
  const isAuthenticated = false;
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[rgba(2,6,23,0.7)] border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section*/}
          <Logo />

          {/* Desktop Menu (Authenticated UI) */}
          <div className="hidden md:flex items-center space-x-4">
            <div>
              <Link
                to="/about"
                className="text-neutral-300 hover:text-[var(--color-primary-500)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                About
              </Link>

              <Link
                to="/contact"
                className="text-neutral-300 hover:text-[var(--color-primary-500)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Contact
              </Link>
              <Link
                to="/privacy"
                className="text-neutral-300 hover:text-[var(--color-primary-500)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Privacy
              </Link>
              <Link
                to={"/terms-conditions"}
                className="text-neutral-300 hover:text-[var(--color-primary-500)] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
          {/* Profile */}
          {isAuthenticated && (
            <>
              <ProfileMenu />
            </>
          )}

          {/* Login Register Panel */}
          {!isAuthenticated && <Panel />}

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button className="text-neutral-400 hover:text-white p-2 text-xl">
              ☰
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
