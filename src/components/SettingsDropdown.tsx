import { useState } from "react";

import {
  Home,
  User,
  Settings,
  Lock,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
} from "lucide-react";

const SettingsDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClose = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div
    className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="relative p-2 rounded-full hover:bg-green-50 hover:dark:bg-gray-800 transition">
        <Settings
          onClick={handleClose}
          size={22}
          strokeWidth={2}
          className="text-black dark:text-gray-300"
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 w-66 bg-white dark:bg-gray-900 shadow-lg border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden z-50">
          <div className="px-6 py-2 font-semibold text-gray-800 dark:text-white border-b border-gray-200 dark:border-gray-700">
            Settings
          </div>

          <div className="flex flex-col divide-y divide-gray-100 dark:divide-gray-700">
            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <User className="w-5 h-5 text-blue-500" />
              Profile
            </button>

            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <Settings className="w-5 h-5 text-green-500" />
              Account Settings
            </button>

            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <Lock className="w-5 h-5 text-purple-500" />
              Privacy & Security
            </button>

            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <CreditCard className="w-5 h-5 text-yellow-500" />
              Payment Methods
            </button>

            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <Bell className="w-5 h-5 text-pink-500" />
              Notifications
            </button>

            <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer">
              <HelpCircle className="w-5 h-5 text-indigo-500" />
              Help & Support
            </button>
            <button className="flex items-center gap-3 px-6 py-3 text-sm text-red-600 dark:text-red-600 hover:bg-red-100 dark:hover:bg-red-700 dark:hover:text-white transition cursor-pointer font-semibold">
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsDropdown;
