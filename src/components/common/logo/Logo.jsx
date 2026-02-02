import React from "react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to={"/"} className="flex items-center cursor-pointer">
      <div className="h-8 w-8 bg-[var(--color-primary-500)] rounded flex items-center justify-center mr-2 shadow-[0_0_10px_rgba(34,197,94,0.5)]">
        <span className="text-[var(--color-bg-950)] text-sm font-bold">
          {"</>"}
        </span>
      </div>
      <span className="font-[var(--font-heading-name)] font-bold text-xl tracking-tight text-white">
        Dev
        <span className="text-[var(--color-primary-500)]">Tinder</span>
      </span>
    </Link>
  );
};

export default Logo;
