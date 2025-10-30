import React from "react";
import { AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-purple-50 dark:from-gray-900 dark:to-gray-950 p-6">
      <div className="bg-white  dark:bg-gray-800 rounded-2xl shadow-md text-center space-y-6 p-8 ">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Oops! Something went wrong
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          The page you're looking for doesn't exist or has an error.
        </p>
        <Link
          to="/"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition cursor-pointer"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
