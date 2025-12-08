import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Navbar, Sidebar } from ".";
import { useSidebar } from "../context/SidebarContext";
import { Search, MoreVertical, ChevronDown, ChevronUp } from "lucide-react";
import ProfitLossChart, { type ProfitLossChartProps } from "./ProfitLossChart"; 

interface Transaction {
  id: string;
  recipientTitle: string;
  recipientDate: string;
  transactionId: string;
  type: string;
  amount: string;
  rawAmount: number;
  status: "Successful" | "Pending" | "Cancelled";
}

interface MonthlyData {
  month: string;
  profit: number;
  loss: number;
  net: number; 
}

interface DailyData {
  date: string;
  profit: number;
  loss: number;
  net: number;
}

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const generateTransactions = (count: number): Transaction[] => {
  const transactions: Transaction[] = [];
  const titles = [
    "Tranquil Workspace Rent", "OrbitX Security Audit", "HelixCorp SaaS License",
    "Skyvault Subdomain Setup", "NovaEdge Design Retainer", "PixelForge Design Package",
    "ApexTrader Monthly Fee", "Zentari Cloud Hosting Plan", "Greenlight Ad Campaign",
    "Zenith AI Service Fee", "BreezeHR Subscription", "EchoDash Logistics Fee",
    "RevolveX Corporate Training", "Urban Cafe Coffee", "Online Course Purchase",
    "Freelance Project Payment", "Software License Renewal", "Utility Bill Payment",
    "Grocery Shopping", "Gym Membership", "Book Store Purchase",
    "Consulting Fee", "Travel Expense", "Restaurant Dinner",
    "Pharmacy Purchase",
  ];
  const types = ["Transfer", "Airtime", "Data", "Electricity", "Paypal", "Credit Card", "Bank Transfer", "Stripe", "Subscription"];
  const statuses: Transaction["status"][] = ["Successful", "Pending", "Cancelled"];
  const amounts = [100000, 250000, 75000, 150000, 50000, 300000, 90000, 120000, 180000, 20000, 40000];

  for (let i = 1; i <= count; i++) {
    const randomAmount = amounts[Math.floor(Math.random() * amounts.length)];
    const isDebit = Math.random() < 0.5;
    const amountSign = isDebit ? "-" : "+";
    const displayAmount = `${amountSign}${formatCurrency(randomAmount)}`;

    const date = new Date(
      2025,
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1,
      Math.floor(Math.random() * 24), 
      Math.floor(Math.random() * 60)
    );
    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit",
    });
    const formattedTime = date
      .toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
      .toLowerCase();

    transactions.push({
      id: `txn-${10000 + i}`,
      recipientTitle: titles[Math.floor(Math.random() * titles.length)],
      recipientDate: `${formattedDate}. ${formattedTime}`,
      transactionId: `#${Math.floor(Math.random() * 90000) + 100000}`,
      type: types[Math.floor(Math.random() * types.length)],
      amount: displayAmount,
      rawAmount: isDebit ? -randomAmount : randomAmount,
      status: statuses[Math.floor(Math.random() * statuses.length)],
    });
  }
  return transactions;
};

const getMonthlySummary = (transactions: Transaction[]): MonthlyData[] => {
  const monthlyMap = new Map<string, { profit: number; loss: number }>();
  transactions.forEach((txn) => {
    const datePart = txn.recipientDate.split(".")[0].trim(); 
    const parts = datePart.replace(/,/g, "").split(" "); 
    if (parts.length < 3) return;
    const [monthName, , yearShort] = parts;
    const monthIndex = new Date(Date.parse(monthName + " 1, 2000")).getMonth();
    const yearFull = `20${yearShort.replace(/'/g, "")}`;
    const monthKey = `${yearFull}-${(monthIndex + 1).toString().padStart(2, '0')}`; 
    const current = monthlyMap.get(monthKey) || { profit: 0, loss: 0 };
    if (txn.rawAmount > 0) {
      current.profit += txn.rawAmount;
    } else {
      current.loss += Math.abs(txn.rawAmount);
    }
    monthlyMap.set(monthKey, current);
  });
  const sortedKeys = Array.from(monthlyMap.keys()).sort();
  return sortedKeys.map((key) => {
    const { profit, loss } = monthlyMap.get(key)!;
    const [year, month] = key.split('-');
    const monthName = new Date(parseInt(year), parseInt(month) - 1).toLocaleString('en-US', { month: 'short', year: '2-digit' }).replace(' ', '/');
    return {
      month: monthName, 
      profit,
      loss,
      net: profit - loss,
    };
  });
};


const getDailySummary = (transactions: Transaction[]): DailyData[] => {
  const dailyMap = new Map<string, { profit: number; loss: number }>();
  transactions.forEach((txn) => {
    const dateKey = txn.recipientDate.split(".")[0].trim();
    const current = dailyMap.get(dateKey) || { profit: 0, loss: 0 };
    if (txn.rawAmount > 0) {
      current.profit += txn.rawAmount;
    } else {
      current.loss += Math.abs(txn.rawAmount);
    }
    dailyMap.set(dateKey, current);
  });
  const dailyData = Array.from(dailyMap.entries()).map(([date, { profit, loss }]) => ({
    date: date,
    profit,
    loss,
    net: profit - loss,
  }));
  dailyData.sort((a, b) => {
    const dateA = new Date(a.date.replace("'", "20")); 
    const dateB = new Date(b.date.replace("'", "20"));
    return dateA.getTime() - dateB.getTime();
  });
  return dailyData;
};

const initialTransactionsData = generateTransactions(60);

const statusColors: Record<Transaction["status"], string> = {
  Successful: "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400",
  Pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300",
  Cancelled: "bg-red-100 text-red-500 dark:bg-red-900/50 dark:text-red-400",
};

const TransactionsComponent: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(
    initialTransactionsData
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<
    "recipient" | "amount" | "status" | null
  >(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const { isSidebarOpen, isMobile } = useSidebar();

  const filteredAndSortedTransactions = useMemo(() => {
    let currentTransactions = [...transactions];

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      currentTransactions = currentTransactions.filter(
        (txn) =>
          txn.recipientTitle.toLowerCase().includes(lower) ||
          txn.transactionId.toLowerCase().includes(lower) ||
          txn.type.toLowerCase().includes(lower)
      );
    }

    if (sortBy) {
      currentTransactions.sort((a, b) => {
        let comparison = 0;
        if (sortBy === "recipient") {
          comparison = a.recipientTitle.localeCompare(b.recipientTitle);
        } else if (sortBy === "amount") {
          comparison = a.rawAmount - b.rawAmount;
        } else if (sortBy === "status") {
          comparison = a.status.localeCompare(b.status);
        }
        return sortOrder === "asc" ? comparison : -comparison;
      });
    }

    return currentTransactions;
  }, [transactions, searchTerm, sortBy, sortOrder]);

  const monthlySummaryData = useMemo(() => {
    return getMonthlySummary(filteredAndSortedTransactions);
  }, [filteredAndSortedTransactions]);

  const dailySummaryData = useMemo(() => {
    return getDailySummary(filteredAndSortedTransactions);
  }, [filteredAndSortedTransactions]);


  const handleSort = (column: "recipient" | "amount" | "status") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const renderSortIcon = (column: "recipient" | "amount" | "status") => {
    if (sortBy === column) {
      return sortOrder === "asc" ? (
        <ChevronUp size={16} className="ml-1 inline" />
      ) : (
        <ChevronDown size={16} className="ml-1 inline" />
      );
    }
    return null;
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((txn) => txn.id !== id));
    setOpenDropdownId(null);
    console.log(`Transaction with ID: ${id} has been deleted`);
  };

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />
      <div
        className={`transition-all duration-300 min-h-fit dark:bg-gray-900 pb-10 ${
          isMobile
            ? "w-full"
            : isSidebarOpen
            ? "w-[calc(100%-270px)] ml-[270px]"
            : "w-[calc(100%-80px)] ml-[85px]"
        }`}
      >
        <Navbar />
        <main>
          <div className="max-w-[1300px] mx-auto px-5">
            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 w-full rounded-lg p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Transaction History
              </h2>

              <div className="mb-6 relative">
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-inner dark:border dark:border-gray-700">
                  <h3 className="text-lg font-semibold dark:text-white mb-4">
                     Monthly Net Balance
                  </h3>
                  <ProfitLossChart
                    {...({
                      data: monthlySummaryData, 
                      dataKey: "month", 
                      bar1Key: "profit", 
                      bar2Key: "loss", 
                      lineKey: "net", 
                      formatCurrency: formatCurrency
                    } as ProfitLossChartProps)} 
                  />
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-inner dark:border dark:border-gray-700">
                  <h3 className="text-lg font-semibold dark:text-white mb-4">
                   Daily Net Balance
                  </h3>
                  <ProfitLossChart
                    {...({
                      data: dailySummaryData, 
                      dataKey: "date", 
                      bar1Key: "profit", 
                      bar2Key: "loss", 
                      lineKey: "net", 
                      formatCurrency: formatCurrency
                    } as ProfitLossChartProps)} 
                  />
                </div>
              </div>

              <div
                className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
                style={{ maxHeight: "600px", overflowY: "scroll" }}
              >
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                    <tr>
                      <th
                        onClick={() => handleSort("recipient")}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase cursor-pointer"
                      >
                        Recipient {renderSortIcon("recipient")}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                        Type
                      </th>
                      <th
                        onClick={() => handleSort("amount")}
                        className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase cursor-pointer"
                      >
                        Amount {renderSortIcon("amount")}
                      </th>
                      <th
                        onClick={() => handleSort("status")}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase cursor-pointer"
                      >
                        Status {renderSortIcon("status")}
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredAndSortedTransactions.map((txn) => (
                      <tr
                        key={txn.id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
                          <div className="flex flex-col">
                            <span>{txn.recipientTitle}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {txn.recipientDate}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {txn.transactionId}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                          {txn.type}
                        </td>
                        <td
                          className={`px-6 py-4 text-sm font-semibold text-right ${
                            txn.amount.startsWith("-")
                              ? "text-red-400"
                              : "text-green-400"
                          }`}
                        >
                          {txn.amount}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              statusColors[txn.status]
                            }`}
                          >
                            {txn.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right relative">
                          <button
                            onMouseEnter={() =>
                              setOpenDropdownId(
                                openDropdownId === txn.id ? null : txn.id
                              )
                            }
                            onMouseLeave={() => setOpenDropdownId(null)}
                            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <MoreVertical size={18} />
                            {openDropdownId === txn.id && (
                              <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20">
                                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                                  View Details
                                </button>
                                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                                  Edit
                                </button>
                                <button
                                  onClick={() =>
                                    handleDeleteTransaction(txn.id)
                                  }
                                  className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-600"
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TransactionsComponent;