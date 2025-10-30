import { useState } from "react";
import {
  User,
  MessageSquare,
  LayoutDashboard,
  Mail,
  Power,
  Briefcase,
} from "lucide-react";

import pic from '../assets/images/rick.png'

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  const user = {
    avatar: pic,
    name: "Rick Sanchez",
    job: "Scientist | Parallel Universe Traveller",
    email: "ricksanchez@gmail.com",
  };

  const handleClose = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      className="relative inline-block"
    >
      <button className="flex items-center">
        <img
          onClick={handleClose}
          src={user.avatar}
          className="rounded-full w-10 border border-gray-200 dark:border-gray-700 object-cover"
          alt="User Avatar"
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 w-82 h-100 bg-white dark:bg-gray-900 shadow-lg rounded-lg overflow-auto scrollbar border border-gray-200 dark:border-gray-700 z-50 ">
          <div className="p-4 flex items-center gap-3 border-b border-gray-200 dark:border-gray-800">
            <img
              onClick={handleClose}
              src={user.avatar}
              className="rounded-full w-[70px] h-[70px] border border-gray-200 dark:border-gray-700 object-cover"
              alt="User Avatar"
            />

            <div className="flex flex-col">
              <div className="text-lg font-semibold text-gray-800 dark:text-white">
                {user.name}
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                <Briefcase
                  size={14}
                  className="tex-gray-500 dark:text-gray-400"
                />
                {user.job}
              </div>

              <div className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-1 mt-1">
                <Mail size={14} className="tex-blue-500 dark:text-blue-400" />
                {user.email}
              </div>
            </div>
          </div>

          <div className="flex flex-col p-2">
            <button className="flex items-center gap-2 px-4 py-3 tex-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors duration-200">
              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg flex items-center justify-between">
                <User size={20} className="text-blue-500" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-medium">My Profile</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Account Settings
                </span>
              </div>
            </button>

            <button className="flex items-center gap-2 px-4 py-3 tex-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors duration-200">
              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg flex items-center justify-between">
                <MessageSquare size={20} className="text-purple-500" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-medium">My Inbox</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Messages & Emails
                </span>
              </div>
            </button>

            <button className="flex items-center gap-2 px-4 py-3 tex-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors duration-200">
              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-lg flex items-center justify-between">
                <LayoutDashboard size={20} className="text-yellow-500" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-medium">My Task</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  To-do and Daily Tasks
                </span>
              </div>
            </button>
          </div>

          <div className="p-4 mt-2 mb-2">
            <div className="bg-linear-to-brs from-blue-500 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 p-4 rounded-lg flex items-center justify-between overflow-hidden relative">
              <div className="z-10">
                <h4 className="text-white text-lg font-semibold">
                  Unlimited Acces
                </h4>
                <button className="mt-3 px-5 py-2 bg-white text-blue-600 font-medium rounded-md hover:bg-gray-100 transition-colors duration-200">
                  Upgrade
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-800 w-full mt-4">
            <button className="w-full py-2 px-4 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
              <Power size={20} className="text-gray-600 dark:text-gray-400" />
              Log Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
