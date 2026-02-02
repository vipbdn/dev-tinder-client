import React from "react";
import { Link } from "react-router-dom";

const Panel = () => {
  return (
    <div className="hidden md:flex items-center space-x-4">
      <Link
        to={"/login"}
        className="text-neutral-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
      >
        Log In
      </Link>
      <Link
        to={"/register"}
        className="
              bg-[var(--color-primary-600)]
              hover:bg-[var(--color-primary-500)]
              text-white
              px-4 py-2
              rounded-[var(--radius-small)]
              text-sm font-bold
              shadow-[0_0_10px_rgba(34,197,94,0.5)]
              transition-all
              hover:scale-105
            "
      >
        Sign Up Free
      </Link>
    </div>
  );
};

export default Panel;
