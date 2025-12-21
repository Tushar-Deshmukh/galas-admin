import { Suspense, useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

const SIDEBAR_WIDTH = 250;

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={toggleSidebar}
        width={SIDEBAR_WIDTH}
      />

      <main className="flex flex-col flex-1 overflow-hidden">
        <Header onMenuClick={toggleSidebar} />

        <section className="p-4 flex-1">
          <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        </section>
      </main>
    </div>
  );
};

export default DashboardLayout;
