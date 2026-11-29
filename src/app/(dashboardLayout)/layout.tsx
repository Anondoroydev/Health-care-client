import DashboardNavbar from "@/components/modules/Dashboard/DashboardNavbar";
import React from "react";

export const dynamic = "force-dynamic";

const CommonDashboardLayout = async ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <DashboardNavbar />
      <main className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {children}
      </main>
    </div>
  );
};

export default CommonDashboardLayout;
