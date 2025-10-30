import React, { useEffect, useState, useRef, type ChangeEvent } from "react";
import { useLocation } from "react-router-dom";
import { Navbar, Sidebar } from "../components";
import { useSidebar } from "../context/SidebarContext";

import { XCircle, Check, MessageCircleWarning } from "lucide-react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "./ui/input-otp";

interface LocationState {
  name?: string;
  accountNumber?: string;
  bank?: string;
}

const getMagnitudeLabel = (num: string | number | undefined): string => {
  const number = Number(num);
  if (isNaN(number)) return "";
  if (number >= 1_000_000) return "Millions";
  if (number >= 1_000) return "Thousands";
  return "Hundreds";
};

const amounts = Array.from({ length: 20 }, (_, i) => (i + 1) * 100);

const TransferAmount: React.FC = () => {
  const { isSidebarOpen, isMobile } = useSidebar();

  const [isOpen, setIsOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [selectedNumber, setSelectedNumber] = useState<string>("");
  const location = useLocation();
  const { name, accountNumber, bank } = (location.state as LocationState) || {};

  const modalRef = useRef<HTMLDivElement | null>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        closeModal();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleOtpChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "");
    setOtp(digitsOnly);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    setSelectedNumber(raw);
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
            <div className="mx-auto p-2 md:p-6 rounded-xl bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border border-gray-800 space-y-4">
              <h2 className="text-2xl font-bold dark:text-gray-100">
                Amount to Send
              </h2>

              <div className="flex items-center gap-3 p-2 border-b border-gray-200 dark:border-gray-700">
                <img
                  src="https://i.pravatar.cc/150?img=1"
                  alt="user"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h1 className="text-md font-bold text-blue-900 dark:text-gray-100">
                    {name ?? "Damian Harvey"}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-200 text-sm">
                    {bank} • {accountNumber}
                  </p>
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  className="w-full p-3 rounded-lg bg-gray-50 dark:text-gray-100 placeholder-gray-500 dark:bg-gray-900 dark:shadow-lg dark:border border-gray-800 outline-none pr-10"
                  placeholder="e.g $35"
                  value={
                    selectedNumber
                      ? `$${Number(selectedNumber).toLocaleString()}`
                      : ""
                  }
                  onChange={handleInputChange}
                />
                {selectedNumber && (
                  <span
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl hover:text-red-400 text-gray-500 cursor-pointer"
                    onClick={() => setSelectedNumber("")}
                  >
                    <XCircle size={20} />
                  </span>
                )}
              </div>

              <div className="grid grid-cols-4 gap-3">
                {amounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setSelectedNumber(String(amt))}
                    className="flex items-center justify-center text-sm md:text-[17px] p-4 bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800 dark:text-gray-300 shadow-sm dark:shadow-lg dark:border border-gray-800 rounded-lg hover:bg-gray-100 transition"
                  >
                    ${amt.toLocaleString()}
                  </button>
                ))}
              </div>

              <input
                type="text"
                className="w-full p-3 rounded-lg bg-gray-50 dark:text-gray-100 placeholder-gray-500 dark:bg-gray-900 dark:shadow-lg dark:border border-gray-800 outline-none pr-10"
                placeholder="Remark"
              />

              <div className="flex justify-center items-center w-full md:w-auto">
                <div
                  onClick={openModal}
                  className="block mx-auto px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition cursor-pointer"
                >
                  Continue
                </div>

                {isOpen && (
                  <div className="fixed inset-0 bg-[#000000a2] bg-opacity-10 flex items-center justify-center z-50">
                    <div
                      ref={modalRef}
                      className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border border-gray-800 rounded-lg p-6 w-96 relative shadow-lg animate-fadeIn"
                    >
                      <div className="flex items-center justify-center">
                        {selectedNumber && (
                          <p className="text-2xl text-center dark:text-gray-100 font-bold max-w-[400px] overflow-auto">
                            ${Number(selectedNumber).toLocaleString()}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <h1 className="text-sm text-gray-500 dark:text-gray-100">
                            Account Number
                          </h1>
                          <p className="text-right text-sm font-medium dark:text-gray-100">
                            {accountNumber}
                          </p>
                        </div>

                        <div className="flex justify-between">
                          <h1 className="text-sm text-gray-500 dark:text-gray-100">
                            Name
                          </h1>
                          <div className="flex items-center gap-3">
                            <img
                              src="https://i.pravatar.cc/150?img=1"
                              alt="user"
                              className="w-5 h-5 rounded-full"
                            />
                            <p className="text-sm font-medium dark:text-gray-100">
                              {name ?? "Damian Harvey"}
                            </p>
                          </div>
                        </div>

                        <div className="flex justify-between">
                          <h1 className="text-sm text-gray-500 dark:text-gray-100">
                            Bank
                          </h1>
                          <p className="dark:text-gray-100">{bank}</p>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-500 dark:text-gray-100">
                            Amount
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 font-bold rounded-md">
                              {getMagnitudeLabel(selectedNumber)}
                            </span>
                            {selectedNumber && (
                              <p className="text-sm dark:text-gray-100 font-semibold max-w-[200px] overflow-auto">
                                ${Number(selectedNumber).toLocaleString()}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-sm font-medium text-gray-700 dark:text-gray-100 my-3">
                        Payment Method
                      </div>
                      <div className="bg-gray-100 dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border border-gray-800 rounded-xl mb-4 p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-sm text-gray-700 dark:text-white font-bold">
                              Available Balance ($250,502.52)
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-400 font-bold">
                              Wallet ($50,502.52)
                            </p>
                          </div>
                          <Check size={20} className="text-green-500" />
                        </div>

                        <div className="mt-3 flex justify-between items-center">
                          <p className="text-sm text-gray-500 dark:text-gray-200">
                            Wealth ($0.00)
                          </p>
                          <MessageCircleWarning size={20} className="text-gray-400" />
                        </div>
                      </div>

                      <div className="text-center mb-2 text-sm font-medium text-gray-700 dark:text-gray-400">
                        Enter Payment Pin
                      </div>

                      <div className="flex justify-center gap-3 mb-5">
                        <InputOTP
                          maxLength={4}
                          className="otp-container"
                          value={otp}
                          onChange={handleOtpChange}
                        >
                          <InputOTPGroup className="otp-group">
                            {[0, 1, 2, 3].map((index) => (
                              <InputOTPSlot
                                key={index}
                                index={index}
                                className="w-[40px] h-[40px] rounded-lg border border-gray-400 outline-none text-center dark:text-gray-100"
                              />
                            ))}
                          </InputOTPGroup>
                        </InputOTP>
                      </div>

                      <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-full cursor-pointer">
                        Pay
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TransferAmount;
