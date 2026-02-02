import React from "react";

const Search = () => {
  return (
    <div className="relative mx-4">
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500 text-sm">
        🔍
      </span>
      <input
        type="text"
        placeholder="Filter by stack (e.g. React, Rust)"
        className="
                  bg-[var(--color-bg-950)]
                  border border-neutral-700
                  text-neutral-300 text-sm
                  rounded-full
                  w-64 pl-10 p-2
                  focus:outline-none
                  focus:ring-2 focus:ring-[var(--color-primary-500)]
                "
      />
    </div>
  );
};

export default Search;
