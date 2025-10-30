import React from "react";
import { Navbar, Sidebar } from "./src/components";
import { useSidebar } from "./src/context/SidebarContext";
import {balance, transfer, accounts} from "./src/assets"

const stats = [
  {
    title: "Account Balance",
    value: "10,500,125",
    statusIcon: balance,
  },
  {
    title: "Total Transfer",
    value: "1,745,432",
    statusIcon: transfer,
  },
  {
    title: "Total Income",
    value: "5,223,432",
    statusIcon: accounts,
  },
]

const Dashboard = () => {
  const { isSidebarOpen, isMobile } = useSidebar();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />

      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          isMobile
            ? "w-full ml-0"
            : isSidebarOpen
            ? "ml-[270px] w-[calc(100%-270px)]"
            : "ml-[85px] w-[calc(100%-85px)]"
        }`}
      >
        <Navbar />

        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-[1300px] mx-auto px-5">

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
