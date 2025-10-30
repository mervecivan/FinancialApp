import React, { useState } from "react";
import { QrCode, LogOut, Loader2, CheckCircle, XCircle } from "lucide-react";
import { Link } from "react-router-dom";

type LogoutStatus = "confirming" | "loggingOut" | "loggedOut" | "error";

const LogoutPage: React.FC = () => {
  const [logoutStatus, setLogoutStatus] = useState<LogoutStatus>("confirming");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleLogout = () => {
    setLogoutStatus("loggingOut");
    setErrorMessage("");

    setTimeout(() => {
      const success = Math.random() > 0.1;

      if (success) {
        setLogoutStatus("loggedOut");
      } else {
        setLogoutStatus("error");
        setErrorMessage("Failed to log out. Please try again.");
      }
    }, 2000);
  };

  const handleReturnToLogin = () => {
    setLogoutStatus("confirming");
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-purple-50 dark:from-gray-900 dark:to-gray-950 p-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-10 max-w-md w-full text-center transform transition-all duration-300 scale-100 opacity-100">
        {logoutStatus === "confirming" && (
          <>
            <LogOut size={64} className="text-green-500 dark:text-green-400 mx-auto mb-6" />

            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Confirm Logout
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Are you sure you want to log out of your account?
            </p>

            <div className="flex flex-col gap-4">
              <button
                onClick={handleLogout}
                className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 font-semibold text-white px-6 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 cursor-pointer"
              >
                Log Out
              </button>
              <Link
                to="/"
                onClick={handleReturnToLogin}
                className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 font-semibold text-gray-800 dark:text-gray-300 px-6 py-3 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 cursor-pointer"
              >
                Cancel
              </Link>
            </div>
          </>
        )}

        {logoutStatus === "loggingOut" && (
          <>
            <Loader2
              size={64}
              className="text-green-500 dark:text-green-400 mx-auto mb-6 animate-spin"
            />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Logging Out...
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Please wait while we securely log you out.
            </p>
          </>
        )}

        {logoutStatus === "loggedOut" && (
          <>
            <CheckCircle
              size={64}
              className="text-green-500 dark:text-green-400 mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Logged Out Successfully!
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              You have been securely logged out of your account.
            </p>

            <Link
              to="/SignInPage"
              onClick={handleReturnToLogin}
              className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 font-semibold text-white px-6 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 cursor-pointer"
            >
              Return to Login
            </Link>
          </>
        )}

        {logoutStatus === "error" && (
          <>
            <XCircle
              size={64}
              className="text-red-500 dark:text-red-400 mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Logout Failed
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              {errorMessage}
            </p>

            <button
              onClick={handleReturnToLogin}
              className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 font-semibold text-white px-6 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 cursor-pointer"
            >
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default LogoutPage;
