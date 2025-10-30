import React, { useState } from "react";
import {
  Mail,
  Lock,
  UserPlus,
  Loader2,
  CheckCircle,
  AlertCircle,
  Chrome,
  QrCode,
  PhoneCallIcon,
} from "lucide-react";

type RegistrationStatus = "idle" | "registering" | "success" | "error";

const SignUpPage: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [registrationStatus, setRegistrationStatus] = useState<RegistrationStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleRegistration = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRegistrationStatus("registering");
    setErrorMessage("");

    if (password !== confirmPassword) {
      setRegistrationStatus("error");
      setErrorMessage("Passwords do not match.");
      return;
    }

    setTimeout(() => {
      if (email === "existing@example.com") {
        setRegistrationStatus("error");
        setErrorMessage("Email already registered. Please use a different one.");
      } else if (Math.random() > 0.8) {
        setRegistrationStatus("error");
        setErrorMessage("Registration failed. Please try again later.");
      } else {
        setRegistrationStatus("success");
      }
    }, 2000);
  };

  const hanldeReset = () => {
    setRegistrationStatus("idle");
    setErrorMessage("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-purple-50 dark:from-gray-900 dark:to-gray-950 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-10 max-w-md w-full text-center transform transition-all duration-300 scale-100 opacity-100">
        {registrationStatus === "success" ? (
          <>
            <CheckCircle
              size={64}
              className="text-green-500 dark:text-green-400 mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Registration Successful!
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Your account has been created. You can now log in.
            </p>
            <button className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-lg font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800">
              Go to Login
            </button>
          </>
        ) : (
          <>
            <UserPlus
              size={64}
              className="text-green-500 dark:text-green-400 mx-auto mb-6"
            />
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
              Create Your Account
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Sign up to get started
            </p>

            <form onSubmit={handleRegistration} className="space-y-6">
              <div className="relative">
                <Mail
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 dark:focus:ring-green-500 focus:border-transparent outline-none transition-colorrs duration-200"
                  required
                />
              </div>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 dark:focus:ring-green-500 focus:border-transparent outline-none transition-colorrs duration-200"
                  required
                />
              </div>

              <div className="relative">
                <Lock
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 dark:focus:ring-green-500 focus:border-transparent outline-none transition-colorrs duration-200"
                  required
                />
              </div>

              {errorMessage && (
                <div className="flex items-center justify-center text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-900">
                  <AlertCircle size={18} className="mr-2" />
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
                disabled={registrationStatus === "registering"}
              >
                {registrationStatus === "registering" ? (
                  <>
                    <Loader2 size={20} className="animate-spin mr-2" />
                    Registering...
                  </>
                ) : (
                  <>
                    <UserPlus size={20} className="mr-2" />
                    Sign Up
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-700 dark:text-gray-300">
              Already have an account?
              <a
                href="#"
                className="text-green-600 dark:text-green-400 hover:underline font-semibold ml-1"
                onClick={hanldeReset}
              >
                Login here
              </a>
            </p>

            <div className="mt-8 text-gray-600 dark:text-gray-300 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white dark:bg-gray-800 px-2 text-gray-500 dark:text-gray-400">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button className="flex items-center justify-center w-12 h-12 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 group">
                <Chrome
                  size={24}
                  className="text-red-500 group-hover:text-red-600 dark:text-red-400 dark:group-hover:text-red-500"
                />
              </button>

              <button className="flex items-center justify-center w-12 h-12 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 group">
                <PhoneCallIcon
                  size={24}
                  className="text-gray-500 group-hover:text-gray-900 dark:text-white dark:group-hover:text-gray-100"
                />
              </button>

              <button className="flex items-center justify-center w-12 h-12 border border-gray-300 dark:border-gray-700 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 group">
                <QrCode
                  size={24}
                  className="text-green-600 group-hover:text-green-700 dark:text-green-500 dark:group-hover:text-green-600"
                />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SignUpPage;
