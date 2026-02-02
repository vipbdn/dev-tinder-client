import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside
      className="
        w-64
        sticky top-16
        h-[calc(100vh-4rem)]
        bg-[var(--color-bg-950)]
        border-r border-neutral-800
        px-4 py-6
        flex flex-col
      "
    >
      {/* Menu */}
      <div className="flex flex-col justify-between h-[100%]">
        <nav className="flex flex-col gap-1">
          <NavLink
            to="/discover"
            className={({ isActive }) =>
              `
            px-4 py-2 rounded-[var(--radius-small)]
            text-sm font-medium
            transition-all
            ${
              isActive
                ? "bg-[var(--color-primary-600)] text-black"
                : "text-neutral-300 hover:bg-[var(--color-bg-900)] hover:text-white"
            }
          `
            }
          >
            Discover
          </NavLink>

          <NavLink
            to="/connections"
            className={({ isActive }) =>
              `
            px-4 py-2 rounded-[var(--radius-small)]
            text-sm font-medium
            transition-all
            ${
              isActive
                ? "bg-[var(--color-primary-600)] text-black"
                : "text-neutral-300 hover:bg-[var(--color-bg-900)] hover:text-white"
            }
          `
            }
          >
            Connections
          </NavLink>
          <NavLink
            to="/messages"
            className={({ isActive }) =>
              `
            px-4 py-2 rounded-[var(--radius-small)]
            text-sm font-medium
            transition-all
            ${
              isActive
                ? "bg-[var(--color-primary-600)] text-black"
                : "text-neutral-300 hover:bg-[var(--color-bg-900)] hover:text-white"
            }
          `
            }
          >
            Messages
          </NavLink>
          <NavLink
            to="/edit-profile"
            className={({ isActive }) =>
              `
            px-4 py-2 rounded-[var(--radius-small)]
            text-sm font-medium
            transition-all
            ${
              isActive
                ? "bg-[var(--color-primary-600)] text-black"
                : "text-neutral-300 hover:bg-[var(--color-bg-900)] hover:text-white"
            }
          `
            }
          >
            Profile
          </NavLink>
        </nav>
      </div>
      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-neutral-800">
        <p className="text-xs text-neutral-500">© DevTinder</p>
      </div>
    </aside>
  );
};

export default Sidebar;
