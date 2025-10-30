import React from "react";
import { QrCode } from "lucide-react";

const SignInQRPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-purple-50 dark:from-gray-900 dark:to-gray-950 p-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md text-center space-y-6 p-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Sign In with QR Code
        </h2>
        <QrCode className="w-32 h-32 mx-auto text-green-600 dark:text-green-400" />
        <p className="text-gray-600 dark:text-gray-300">
          Scan this QR code with your banking app to sign in securely.
        </p>
        <button
          type="button"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition cursor-pointer"
        >
          Refresh Code
        </button>
      </div>
    </div>
  );
};

export default SignInQRPage;
