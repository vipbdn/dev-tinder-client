import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/navbar/Navbar";

const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
