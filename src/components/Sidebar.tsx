import React, { useState, useEffect } from "react";

import { Link, NavLink, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  CreditCard,
  Send,
  List,
  BellDot,
  Settings2,
  LogOut,
  User,
  Lock,
  UserPlus,
  UserCheck,
  QrCode,
  MailWarning,
  ChevronDown,
  TrendingUp,
} from "lucide-react";
import { useSidebar } from "../context/SidebarContext"

import pic from '../assets/images/rick.png'


type SidebarProps = {
    isOpen: boolean
    isCollapsed?: boolean
    className?: string
}

const Sidebar = ({ isCollapsed }: SidebarProps) => {
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const { isSidebarOpen, setIsSidebarOpen } = useSidebar();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 1300);

  useEffect(() => {
    const handleResize = () => {
      const mobileView = window.innerWidth < 1300;
      setIsMobile(mobileView);
      if (mobileView) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const location = useLocation();

  const authRoutes = [
    "/SignUpPage",
    "/SignInPage",
    "/SignInQRPage",
    "/ErrorPage",
  ];

  const isAuthActive = authRoutes.includes(location.pathname);
  useEffect(() => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [location.pathname]);
  const handleNavLinkClick = () => {
    if (isMobile) {
      setTimeout(() => setIsSidebarOpen(false), 10);
    }
  };
  return (
    <div
      className={`dark:shadow-2xl border-r border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs dark:shadow-none text-white h-full fixed z-[150] left-0 top-0 transition-all duration-300   ${
        isMobile
          ? `fixed top-0 left-0 h-full z-80 ${
              isSidebarOpen ? "left-0 w-[280px]" : "-left-[-100rem]"
            }`
          : `top-0 left-0 ${isSidebarOpen ? "w-[270px] " : "w-[85px]"}`
      } `}
    >
      <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
        {isCollapsed && (
          <div className="p-4 py-3 overflow-hidden">
            <img
              src= {pic}
              alt="User Avatar"
              className="rounded-full w-[49px] h-full border-b border-gray-300 object-cover"
            />
          </div>
        )}
        {!isCollapsed && (
          <div className="flex items-center gap-2 p-4 py-3 overflow-hidden">
            <img
              src= {pic}
              alt="User Avatar"
              className="rounded-full w-[50px] h-full border-2 border-gray-500 object-cover"
            />
            <span className="whitespace-nowrap">
              <h2 className="text-1xl text-gray-800 dark:text-gray-200 font-bold">
                Rick Sanchez
              </h2>
              <p className="text-gray-800 dark:text-gray-100 text-sm">
                Parallel Universe Traveler
              </p>
            </span>
          </div>
        )}
      </div>

      <nav className="flex flex-col gap-4.5 relative p-4 h-[100vh] text-black dark:text-white text-sm overflow-auto dashboard-scrollbar">
        <ul className="flex flex-col max-h-[70vh] overflow-auto scrollbar gap-3">
          <NavLink onClick={handleNavLinkClick} to="/" end>
            {({ isActive }) => (
              <SidebarItem
                icon={LayoutDashboard}
                text="Dashboard"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/cards" end>
            {({ isActive }) => (
              <SidebarItem
                icon={CreditCard}
                text="Cards"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/transfer" end>
            {({ isActive }) => (
              <SidebarItem
                icon={Send}
                text="Transfer"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/transactions" end>
            {({ isActive }) => (
              <SidebarItem
                icon={List}
                text="Transactions"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/reports" end>
            {({ isActive }) => (
              <SidebarItem
                icon={BellDot}
                text="Reports"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/exchange-tracker" end>
            {({ isActive }) => (
              <SidebarItem
                icon={TrendingUp}
                text="Exchange Tracker"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <NavLink onClick={handleNavLinkClick} to="/settings" end>
            {({ isActive }) => (
              <SidebarItem
                icon={Settings2}
                text="Settings"
                isCollapsed={isCollapsed}
                isActive={isActive}
              />
            )}
          </NavLink>

          <div
            className={`flex items-center rounded-lg relative cursor-pointer`}
            onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
          >
            <SidebarItem
              icon={Lock}
              text="Authentication"
              isCollapsed={isCollapsed}
              isActive={isAuthActive}
            />
            {isCollapsed && (
              <ChevronDown
                size={18}
                className={`absolute bg-green-500 text-white rounded-full right-0.5 top-2 transition-transform duration-300 ponter-events-none ${
                  isCategoryDropdownOpen || isAuthActive ? "rotate-180" : ""
                }`}
              />
            )}

            {!isCollapsed && (
              <ChevronDown
                size={18}
                className={`absolute bg-green-500 text-white rounded-full right-3 transition-transform duration-300 ponter-events-none ${
                  isCategoryDropdownOpen || isAuthActive ? "rotate-180" : ""
                }`}
              />
            )}
          </div>

          <div
            className={`transition-max-h duration-300 ${
              isCategoryDropdownOpen ? "max-h-git" : "max-h-0 hidden"
            }`}
          >
            {isCollapsed && (
              <ul className="flex flex-col gap-3 py-2 max-h-fit">
                <NavLink onClick={handleNavLinkClick} to="/SignUpPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={UserPlus}
                      text="Sign Up"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/SignInPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={UserCheck}
                      text="Sign In"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/SignInQRPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={QrCode}
                      text="Sign In QR"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/LogoutPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={LogOut}
                      text="Sign Up"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/ErrorPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={MailWarning}
                      text="Error Page"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>
              </ul>
            )}

            {!isCollapsed && (
              <ul className="flex flex-col gap-3 pl-5 py-2 max-h-fit">
                <NavLink onClick={handleNavLinkClick} to="/SignUpPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={UserPlus}
                      text="Sign Up"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/SignInPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={UserCheck}
                      text="Sign In"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/SignInQRPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={QrCode}
                      text="Sign In QR"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/LogoutPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={LogOut}
                      text="Logout"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>

                <NavLink onClick={handleNavLinkClick} to="/ErrorPage" end>
                  {({ isActive }) => (
                    <SidebarItem
                      icon={MailWarning}
                      text="Error Page"
                      isCollapsed={isCollapsed}
                      isActive={isActive}
                    />
                  )}
                </NavLink>
              </ul>
            )}
          </div>
        </ul>

        <div
          onClick={handleNavLinkClick}
          className="flex items-center justify-center absolute bottom-30 sm:bottom-23 left-0 z-40 w-full"
        >
          {isCollapsed && (
            <Link
              to="/"
              onMouseEnter={() => setLogoutModal(true)}
              onMouseLeave={() => setLogoutModal(false)}
              className="flex items-center justify-center gap-4 w-[70px] p-2 bg-green-400 transition-colors duration-200 rounded-md"
            >
              {isCollapsed && (
                <div>
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hiddden">
                    <User className="text-red-600" size={20} />
                    {logoutModal && (
                      <div className="absolute text-xs font-semibold z-100 bottom-16 left-4.5 text-black rounded-lg p-1 px-1.5 bg-gray-700 dark:bg-gray-800 dark:border dark:border-gray-700 dark:text-white">
                        <p className="sticky z-100 text-white">Logout</p>
                        <div className="absolute w-4 h-4 bg-gray-700 dark:bg-gray-800 px-2 top-3.5 left-4 z-0 rotate-134"></div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {!isCollapsed && (
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <User className="text-red-600" size={20} />
                </div>
              )}

              {!isCollapsed && (
                <div className="flex flex-col">
                  <span className="text-white text-sm font-medium">
                    Signed in as
                  </span>
                  <span className="text-white text-md font-bold">
                    Rick Sanchez
                  </span>
                </div>
              )}
            </Link>
          )}
          {!isCollapsed && (
            <Link
              to="/"
              className="flex items-center gap-4 w-[220px] p-4 bg-green-400 transition-colors duration-200 rounded-md"
            >
              {isCollapsed && (
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <User className="text-red-600" size={20} />
                </div>
              )}
              {!isCollapsed && (
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <User className="text-red-600" size={20} />
                </div>
              )}

              {!isCollapsed && (
                <div className="flex flex-col">
                  <span className="text-white text-sm font-medium">
                    Signed in as
                  </span>
                  <span className="text-white text-md font-bold">
                    Rick Sanchez
                  </span>
                </div>
              )}
              {!isCollapsed && (
                <Link
                  to="/"
                  onMouseEnter={() => setLogoutModal(true)}
                  onMouseLeave={() => setLogoutModal(false)}
                  className="flex items-center justify-center cursor-pointer"
                >
                  <LogOut className="text-white" size={18} />
                </Link>
              )}
            </Link>
          )}

          {logoutModal && (
            <div className="absolute bg-gray-700 z-40 text-xs font-semibold bottom-13 left-48 text-black rounded-lg p-1.5 px-1.5 dark:shadow-xl dark:bg-gray-900 dark:border dark:border-gray-700 dark:text-white">
              <p className="sticky z-100 text-white">logout</p>
              <div className="absolute w-4 h-4 bg-gray-700 dark:bg-gray-900 px-2 top-3.5 left-4 z-0 rotate-134"></div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

interface SidebarItemsProps {
    icon: React.ElementType
    text: string
    isCollapsed?: boolean
    isActive: boolean
}

const SidebarItem = ({ icon: Icon, text, isCollapsed, isActive }: SidebarItemsProps) => {
  return (
    <div className="w-full">
      {isCollapsed && (
        <div
          className={`flex items-center justify-center w-full p-3 group hover:bg-green-400 hover:text-white rounded-lg cursor-pointer ${
            isActive ? "bg-green-400 text-white" : ""
          }`}
        >
          <Icon
            className={`text-xl group-hover:text-white dark:text-white text-black ${
              isActive ? "text-white" : ""
            }`}
            size={25}
            strokeWidth={1.5}
          />
          {!isCollapsed && <span className="ml-3">{text}</span>}
        </div>
      )}

      {!isCollapsed && (
        <div
          className={`flex items-center w-full p-3 group hover:bg-green-400 hover:text-white rounded-lg cursor-pointer  ${
            isActive ? "bg-green-400 text-white" : ""
          } `}
        >
          <Icon
            className={`group-hover:text-white dark:text-white text-black ${
              isActive ? "text-white" : ""
            }`}
            size={25}
            strokeWidth={1.5}
          />
          {!isCollapsed && <span className="ml-2">{text}</span>}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
