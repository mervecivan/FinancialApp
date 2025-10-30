import React, { useState, type ChangeEvent } from "react";
import { Navbar, Sidebar } from "../components";
import { useSidebar } from "../context/SidebarContext";
import pic from '../assets/images/rick.png'
import {
  UserCog,
  Bell,
  CreditCard,
  ShieldCheck,
  ToggleRight,
  ToggleLeft,
  Landmark,
  LogOut,
  Camera,
  Info,
  PlusCircle,
  Trash2,
  KeyRound,
  Mail,
  MessageSquareText,
  Activity,
  BellOff,
  UserCog2,
} from "lucide-react";

interface Tab {
  label: string;
  icon: React.ReactNode;
}

interface Profile {
  name: string;
  email: string;
  phone: string;
  bio: string;
  avatar: string;
}

interface Password {
  current: string;
  new: string;
  confirmNew: string;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  emailLoginAlerts: boolean;
  smsLoginAlerts: boolean;
}

interface Notifications {
  emailAlerts: boolean;
  smsAlerts: boolean;
  accountActivity: boolean;
  Promotions: boolean;
  muteAll: boolean;
}

interface PaymentMethod {
  id: number;
  type: "Visa" | "MasterCard" | "Bank Account";
  last4?: string;
  account?: string;
  expiry?: string;
  isDefault: boolean;
}

interface NewPaymentMethod {
  type: "Visa" | "MasterCard" | "Bank Account" | "";
  number: string;
  expiry: string;
  cvv: string;
}

const tabs: Tab[] = [
  { label: "Profile", icon: <UserCog className="w-5 h-5 mr-2" /> },
  { label: "Security", icon: <ShieldCheck className="w-5 h-5 mr-2" /> },
  { label: "Notifications", icon: <Bell className="w-5 h-5 mr-2" /> },
  { label: "Payments", icon: <CreditCard className="w-5 h-5 mr-2" /> },
];

const SettingsPage: React.FC = () => {
  const { isSidebarOpen, isMobile } = useSidebar();
  const [activeTab, setActiveTab] = useState<string>("Profile");
  const [profile, setProfile] = useState<Profile>({
    name: "Rick Sanchez",
    email: "rick.sanchez@example.com",
    phone: "124-456-7890",
    bio: "I am a dedicated financial professional passionate about helping clients achieve their financial goals.",
    avatar: pic
  });

  const [password, setPassword] = useState<Password>({
    current: "",
    new: "",
    confirmNew: "",
  });

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: true,
    emailLoginAlerts: true,
    smsLoginAlerts: false,
  });

  const [notifications, setNotifications] = useState<Notifications>({
    emailAlerts: true,
    smsAlerts: false,
    accountActivity: true,
    Promotions: false,
    muteAll: false,
  });

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: 1, type: "Visa", last4: "4242", expiry: "12/26", isDefault: true },
    { id: 2, type: "MasterCard", last4: "1111", expiry: "08/25", isDefault: false },
    { id: 3, type: "Bank Account", account: "Checking(...3456)", isDefault: true },
  ]);

  const [newPaymentMethod, setNewPaymentMethod] = useState<NewPaymentMethod>({
    type: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    field: keyof Profile | keyof Password | keyof NewPaymentMethod
  ) => {
    const value = e.target.value;
    if (field in profile) setProfile({ ...profile, [field]: value } as Profile);
    else if (field in password) setPassword({ ...password, [field]: value } as Password);
    else setNewPaymentMethod({ ...newPaymentMethod, [field]: value } as NewPaymentMethod);
  };

  const renderTab = () => {
    switch (activeTab) {
      case "Profile":
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold dark:text-white">Personal Information</h3>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="relative">
                <img
                  src={profile.avatar}
                  alt="User Avatar"
                  className="w-24 h-24 rounded-full object-cover border-4 border-green-200 dark:border-gray-700 shadow-md"
                />
                <label
                  htmlFor="avatar-upload"
                  className="absolute bottom-0 right-0 bg-green-500 hover:bg-green-700 text-white p-2 rounded-full cursor-pointer shadow-lg transition-colors"
                >
                  <Camera size={20} />
                  <input
                    type="file"
                    id="avatar-upload"
                    accept="image/*"
                    className="hidden"
                  />
                </label>
              </div>
              <div>
                <p className="text-lg font-semibold dark:text-white">{profile.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{profile.email}</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => handleInputChange(e, "name")}
                className="w-full mt-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => handleInputChange(e, "email")}
                className="w-full mt-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => handleInputChange(e, "phone")}
                className="w-full mt-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-green-500 focus:border-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => handleInputChange(e, "bio")}
                rows={4}
                className="w-full mt-1 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-green-500 focus:border-green-500 outline-none"
                placeholder="Tell us about yourself"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />
      <div
        className={`transition-all duration-300 min-h-fit dark:bg-gray-900 pb-10 ${
          isMobile
            ? "w-[calc(100%-0px)]"
            : isSidebarOpen
            ? "w-[calc(100%-270px)] ml-[270px]"
            : "w-[calc(100%-80px)] ml-[85px]"
        }`}
      >
        <Navbar />
        <main>
          <div className="max-w-[1300px] mx-auto px-5">
            <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-900 dark:text-white mb-6">
              <UserCog2 size={25} /> Settings
            </h1>

            <div className="flex flex-col lg:flex-row gap-5">
              <div className="flex lg:flex-col justify-between gap-1 p-2 bg-white w-full lg:w-sm h-fit dark:bg-gray-900 dark:border dark:border-gray-800 rounded-xl shadow-sm dark:shadow-xl overflow-x-auto lg:overflow-visible">
                {tabs.map((tab) => (
                  <button
                    key={tab.label}
                    onClick={() => setActiveTab(tab.label)}
                    className={`flex items-center justify-start px-4 py-3 lg:w-full rounded-lg transition-all font-medium text-md flex-shrink-0 lg:flex-shrink cursor-pointer ${
                      activeTab === tab.label
                        ? "bg-green-400 text-white shadow-md"
                        : "bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="bg-white w-full dark:bg-gray-900 dark:border dark:border-gray-800 p-6 md:p-8 rounded-xl shadow-sm dark:shadow-xl space-y-6">
                {renderTab()}
                {activeTab !== "Payments" && (
                  <button className="mt-6 bg-green-400 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md">
                    Save Changes
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsPage;
