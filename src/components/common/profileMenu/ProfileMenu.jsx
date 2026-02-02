import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, User, LogOut } from "lucide-react";
import { Bell } from "lucide-react";

const ProfileMenu = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex items-center gap-4">
      <div>
        <div className="relative">
          <Bell />
          <span className="absolute p-1 -top-3 -right-2 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center">
            10
          </span>
        </div>
      </div>
      <div ref={menuRef} className="relative ml-3">
        {/* Trigger */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="
          flex items-center gap-1
          rounded-full
          focus:outline-none  
          cursor-pointer
        "
        >
          <img
            className="
            h-8 w-8 rounded-full object-cover
            border border-neutral-700
          "
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
            alt="User profile"
          />

          <ChevronDown size={16} className="text-neutral-400" />
        </button>
      </div>
      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute right-0 mt-2 w-52
            rounded-[var(--radius-large)]
            bg-[var(--color-bg-950)]
            border border-neutral-800
            shadow-[var(--shadow-custom)]
            z-50
          "
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-neutral-800">
            <p className="text-sm text-white font-medium">Vipin Kumar</p>
            <p className="text-xs text-neutral-500">vipin@example.com</p>
          </div>

          {/* Menu items */}
          <div className="py-1">
            <button
              onClick={() => {
                setOpen(false);
                navigate("/edit-profile");
              }}
              className="
                w-full flex items-center gap-2
                px-4 py-2 text-sm
                text-neutral-300
                  transition-all
              hover:bg-[var(--color-primary-500)]
              hover:text-black
              cursor-pointer
              "
            >
              <User size={16} />
              Profile
            </button>

            <div className="my-1 border-t border-neutral-800" />

            <button
              onClick={handleLogout}
              className="
                w-full flex items-center gap-2
                px-4 py-2 text-sm
                text-red-400
                hover:bg-[rgba(239,68,68,0.1)]
                transition-colors
                cursor-pointer
              "
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
