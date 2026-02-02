import { Link } from "react-router-dom";
import Logo from "../logo/Logo";
import Search from "../search/Search";
import ProfileMenu from "../profileMenu/ProfileMenu";
import Panel from "../panel/Panel";

const DashboardNavbar = () => {
  const isAuthenticated = false;
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[rgba(2,6,23,0.7)] border-b border-neutral-800">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section*/}
          <Logo />

          {/* Desktop Menu (Authenticated UI) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search */}
            <Search />
          </div>
          {/* Profile */}

          <>
            <ProfileMenu />
          </>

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

export default DashboardNavbar;
