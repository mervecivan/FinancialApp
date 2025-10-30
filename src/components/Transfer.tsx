import React, { useState, useRef, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Link, useNavigate } from "react-router-dom"
import { Navbar, Sidebar } from "../components"
import { useSidebar } from "../context/SidebarContext"

interface Account {
  name: string;
  account: string;
  bank: string;
  img: string;
}

const generateAccount = (index: number, isFavorite = false): Account => {
  const names = [
    "Herman Tran",
    "Morris Lucas",
    "Willard Lyons",
    "Brenda Fisher",
    "Clarence Sutton",
    "Dorothy Wade",
    "Eugene Sanchez",
    "Florence Riley",
    "Geraldine Clark",
    "Harold Miller",
    "Jessica Taylor",
    "Kenneth White",
    "Linda Davis",
    "Paulina Martinez",
    "Robert Wilson",
    "Sandra Moore",
    "Thomas Hall",
    "Victoria King",
    "Walter Wright",
    "Nancy Perez",
  ];

  const banks = [
    "GTBank",
    "Access Bank",
    "UBA",
    "Zenith Bank",
    "First Bank",
    "Stanbic IBTC",
    "Fidelity Bank",
    "Ecobank",
    "Union Bank",
    "Wema Bank",
  ];

  const randomName = names[(index + (isFavorite ? 5 : 0)) % names.length];
  const randomAccount = Math.floor(
    1000000000 + Math.random() * 9000000000
  ).toString();
  const randomBank = banks[Math.floor(Math.random() * banks.length)];
  const randomImgIndex = ((index + (isFavorite ? 10 : 0)) % 50) + 1;
  const randomImg = `https://i.pravatar.cc/150?img=${randomImgIndex}`;

  return {
    name: randomName,
    account: randomAccount,
    bank: randomBank,
    img: randomImg,
  };
};

const recentAccounts: Account[] = Array.from({ length: 6 }, (_, i) =>
  generateAccount(i, false)
);
const favouriteAccounts: Account[] = Array.from({ length: 6 }, (_, i) =>
  generateAccount(i, true)
);

const Transfer: React.FC = () => {
  const { isSidebarOpen, isMobile } = useSidebar();

  const [showName, setShowName] = useState<boolean>(false);
  const [accountNumber, setAccountNumber] = useState<string>("");
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeModal = () => setIsOpen(false);

  // 🔹 Loading ve validation kontrolü
  useEffect(() => {
    if (loading) {
      const timeout = setTimeout(() => {
        setLoading(false);
        if (!accountNumber || accountNumber.length < 10) {
          setError("Account number must be 10 digits.");
        } else {
          setShowName(true);
          setError("");
        }
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [loading, accountNumber]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleNavigate = () => {
    navigate("/TransferAmount", {
      state: {
        name: "Damian Harvey",
        accountNumber,
        bank: "Starlink Banks",
      },
    });
  };

  const handleAccountNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // sadece rakam
    setAccountNumber(value);
    if (value === "") {
      setShowName(false);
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
            <div className="space-y-5">
              <form
                onSubmit={handleSubmit}
                className="flex gap-3 w-full relative"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  onInput={(e) => {
                    const input = e.target as HTMLInputElement;
                    input.value = input.value.replace(/\D/g, "");
                  }}
                  onChange={handleAccountNumber}
                  value={accountNumber}
                  className="border border-gray-200 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-100 outline-none w-full p-2 rounded-[8px]"
                  placeholder="Enter 10-digit Account Number"
                  required
                />

                <button
                  onClick={() => setLoading(true)}
                  type="submit"
                  className="bg-green-400 hover:bg-green-500 transition w-[130px] text-center text-white text-lg p-3 font-bold rounded-md cursor-pointer"
                >
                  Confirm
                </button>
              </form>

              {error && (
                <p className="text-red-500 text-sm mt-2 transition-opacity duration-300">
                  {error}
                </p>
              )}

              {loading && (
                <div className="flex justify-center items-center mt-4">
                  <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}

              {showName && (
                <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border border-gray-800 p-3 text-md text-gray-800 dark:text-gray-300 rounded-md">
                  <h1 className="text-lg font-bold dark:text-gray-100">
                    Damian Harvey
                  </h1>
                  Starlink Bank • {accountNumber}
                </div>
              )}

              {showName && (
                <button
                  onClick={handleNavigate}
                  type="button"
                  className="bg-green-500 hover:bg-green-600 transition w-[130px] text-center text-white text-lg p-3 font-bold rounded-md cursor-pointer"
                >
                  Next
                </button>
              )}
            </div>

            <Tabs defaultValue="account" className="w-full mt-10">
              <div className="flex items-center justify-between">
                <TabsList className="space-x-2 dark:bg-gray-900 p-0.5">
                  <TabsTrigger
                    value="account"
                    className="dark:bg-gray-800 bg-gray-0 dark:text-gray-100 shadow-none cursor-pointer"
                  >
                    Recents
                  </TabsTrigger>
                  <TabsTrigger
                    value="favourite"
                    className="dark:bg-gray-800 bg-gray-0 dark:text-gray-100 shadow-none cursor-pointer"
                  >
                    Favourite
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="account">
                {recentAccounts.map((acc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-white dark:bg-gray-900 shadow dark:shadow-lg dark:border border-gray-800 hover:bg-gray-50 p-4 rounded-lg mb-3"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={acc.img}
                        alt={acc.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-md font-semibold text-gray-800 dark:text-white">
                          {acc.name}
                        </h4>
                        <p className="text-md text-gray-800 dark:text-gray-300">
                          {acc.account} • {acc.bank}
                        </p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-400 hover:border-gray-400 text-sm dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 rounded-lg hover:bg-green-50 transition cursor-pointer">
                      Choose
                    </button>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="favourite">
                {favouriteAccounts.map((acc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-white dark:bg-gray-900 shadow dark:shadow-lg dark:border border-gray-800 hover:bg-gray-50 p-4 rounded-lg mb-3"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={acc.img}
                        alt={acc.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-md font-semibold text-gray-800 dark:text-white">
                          {acc.name}
                        </h4>
                        <p className="text-md text-gray-800 dark:text-gray-300">
                          {acc.account} • {acc.bank}
                        </p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-400 hover:border-gray-400 text-sm dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 rounded-lg hover:bg-green-50 transition cursor-pointer">
                      Choose
                    </button>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Transfer;
