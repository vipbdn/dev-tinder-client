import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/sidebar/Sidebar";
import DashboardNavbar from "../components/common/navbar/DashboarNavbar";

const PrivateLayout = () => {
  return (
    <>
      <DashboardNavbar />
      <main className="pt-8">
        <div className="flex">
          <Sidebar />
          <section className="flex-1 bg-[var(--color-bg-900)] min-h-screen">
            <Outlet />
          </section>
        </div>
      </main>
    </>
  );
};

export default PrivateLayout;
