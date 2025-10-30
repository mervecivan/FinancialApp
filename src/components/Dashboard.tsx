import React, { useMemo, useState } from "react";
import { Navbar, Sidebar } from "../components";
import { useSidebar } from "@/context/SidebarContext";
import { balance, transfer, accounts } from "../assets"
import Chart from "react-apexcharts"
import type { ApexOptions } from "apexcharts";
import { ChevronDown, ChevronUp, MoreVertical, Search, SearchIcon } from "lucide-react";

const stats = [
  {
    title: "Account Balance",
    value: "10,500,125",
    statusIcon: balance,
  },
  {
    title: "Total Transfer",
    value: "1,745,432",
    statusIcon: transfer,
  },
  {
    title: "Total Income",
    value: "5,223,432",
    statusIcon: accounts,
  },
]

const incomeExpensesOptions: ApexOptions = {
  chart: { type: "bar" as const, stacked: true, height: 350 },
  xaxis: {
    categories: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  },
  colors: ["#00E396", "#5145ff"],
  legend: { position: "bottom" as const },
}

const categories = incomeExpensesOptions.xaxis?.categories

const incomeExpensesSeries = [
  {
    name: "Income",
    data: [40, 50, 60, 70, 65, 72, 68, 75, 77, 79, 81, 85],
  },
  {
    name: "Expenses",
    data: [20, 30, 25, 30, 32, 31, 33, 34, 35, 36, 37, 39]
  },
]

const options: ApexOptions = {
  chart: {
    height: 300,
    type: "area",
  },
  dataLabels: {
    enabled: false
  },
  stroke: {
    curve: "smooth"
  },
  xaxis: {
    type: "datetime",
    categories: [
      "2018-09-19T00:00:00.0002",
      "2018-09-19T01:00:00.0002",
      "2018-09-19T02:00:00.0002",
      "2018-09-19T03:00:00.0002",
      "2018-09-19T04:00:00.0002",
      "2018-09-19T05:00:00.0002",
      "2018-09-19T06:00:00.0002",
    ]
  },
  tooltip: {
    x: {
      format: "dd/MM/yy HH:mm"
    },
  },
}

const series = [
  {
    name: "series1",
    data: [31, 40, 28, 51, 42, 109, 100]
  },
  {
    name: "series2",
    data: [11, 32, 45, 32, 34, 52, 45]
  },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}

const generateTransactions = (count: number) => {
  const transactions: Transaction[] = []
  const titles = [
    "Tranquil Workspace Rent",
    "OrbitX Security Audit",
    "HelixCorp SaaS License",
    "Skyvault Subdomain Setup",
    "NovaEdge Design Retainer",
    "PixelForge Design Package",
    "ApexTrader Monthly Fee",
    "Zentari Cloud Hosting Plan",
    "Greenlight Ad Campaign",
    "Zenith AI Service Fee",
    "BreezeHR Subscription",
    "EchoDash Logistics Fee",
    "RevolveX Corporate Training",
    "Urban Cafe Coffee",
    "Online Course Purchase",
    "Freelance Project Payment",
    "Software License Renewal",
    "Utility Bill Payment",
    "Grocery Shopping",
    "Gym Membership",
    "Book Store Purchase",
    "Consulting Fee",
    "Travel Expense",
    "Restaurant Dinner",
    "Pharmacy Purchase",
  ]
  const types = [
    "Transfer",
    "Airtime",
    "Data",
    "Electricity",
    "Paypal",
    "Credit Card",
    "Bank Transfer",
    "Stripe",
    "Subscription",
  ]

  const statuses: TransactionStatus[] = ["Successful", "Pending", "Cancelled"]
  const amounts = [
    100000, 250000, 75000, 150000, 50000, 300000, 90000, 120000, 180000, 20000,
    40000,
  ]

  for (let i = 1; i <= count; i++) {
    const randomTitle = titles[Math.floor(Math.random() * titles.length)]
    const randomType = types[Math.floor(Math.random() * types.length)]
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
    const randomAmount = amounts[Math.floor(Math.random() * amounts.length)]
    const isDebit = Math.random() < 0.5
    const amountSign = isDebit ? "-" : "+"
    const displayAmount = `${amountSign}${formatCurrency(randomAmount)}`
    const date = new Date(
      2025,
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 20)
    )
    const formattedDate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit"
    }).replace("/", "")
    const formattedTime = date.toLocaleDateString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).toLowerCase()
    transactions.push({
      id: `txn-${10000 + i}`,
      recepientTitle: randomTitle,
      recepientDate: `${formattedDate}. ${formattedTime}`,
      transactionId: `${Math.floor(Math.random() * 90000) + 100000}`,
      type: randomType,
      amount: displayAmount,
      rawAmount: isDebit ? -randomAmount : randomAmount,
      status: randomStatus,
    })
  }
  return transactions
}

type TransactionStatus = "Successful" | "Pending" | "Cancelled";

interface Transaction {
  id: string;
  recepientTitle: string;
  recepientDate: string;
  transactionId: string;
  type: string;
  amount: string;
  rawAmount: number;
  status: TransactionStatus;
}

const initialTransactionsData = generateTransactions(60)
const statusColors: Record<TransactionStatus, string> = {
  Successful: "bg-green-100 text-green-600",
  Pending: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-500",
}

const Dashboard = () => {
  const [transactions, setTransactions] = useState(initialTransactionsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"recepient" | "amount" | "status" | null>(null)
  const [sortOrder, setSortOrder] = useState("asc")
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null)
  const { isSidebarOpen, isMobile } = useSidebar();

  const filteredAndSortedTransactions = useMemo(() => {
    let currentTransactions = [...transactions];
    if (searchTerm) {
      currentTransactions = currentTransactions.filter(
        (txn) =>
          txn.recepientDate.toLowerCase().includes(searchTerm.toLowerCase()) ||
          txn.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          txn.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (sortBy) {
      currentTransactions.sort((a, b) => {
        let comparison = 0;
        if (sortBy === "recepient") {
          comparison = a.recepientDate.localeCompare(b.recepientDate);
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

  const handleSort = (column: "recepient" | "amount" | "status") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
  }

  const renderSortIcon = (column: "recepient" | "amount" | "status") => {
    if (sortBy === column) {
      return sortOrder === "asc" ? (
        <ChevronUp size={16} className="ml-1" />
      ) : (
        <ChevronDown size={16} className="ml-1" />
      )
    }
    return null
  }

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prevTransations) =>
      prevTransations.filter((txn) => txn.id !== id)
    );
    setOpenDropdownId(null);
    console.log(`Transaction with ID: ${id} has been deleted`);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      <Sidebar
        isOpen={isSidebarOpen}
        isCollapsed={!isSidebarOpen}
        className={`fixed top-0 left-0 h-full z-50 transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }sm:static sm:translate-x-0 sm:w-[270px] sm:flex-shrink-0`} />

      <div
        className={`flex flex-col flex-1 transition-all duration-300 min-w-0 ml-0 w-full sm:ml-0 ${isSidebarOpen ? "lg:ml-[270px] lg:w-[calc(100%-270px)]" :
          "lg:ml-[270px] lg:w-[calc(100%-85px)]"
          }`}
      >
        <Navbar />

        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-[1300px] mx-auto space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-4">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="flex min-w-0items-center flex-wrap gap-4 bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-lg p-5 w-full"
                >
                  <img className="w-10 h-10" src={item.statusIcon} alt={item.title} />
                  <div className="flex flex-col text-right">
                    <h1 className="text-lg dark:text-white">{item.title}</h1>
                    <h3 className="text-[17px] font-semibold text-gray-600 dark:text-gray-400">
                      ${item.value}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-lg">
                <header className="flex items-start justify-between p-5">
                  <div>
                    <h2 className="text-md font-semibold text-gray-700 dark:text-white">Monthly Income</h2>
                    <p className="text-gray-500 dark:text-gray-300 text-sm">Balance by date</p>
                  </div>
                  <form className="relative w-[150px]">
                    <select className="w-full px-4 py-2 pr-10 text-sm border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 appearance-none">
                      {categories.map((category: string, index: number) => (
                        <option key={index} value={category}>{category}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg className="w-4 h-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.1 1.02l-4.25 4.65a.75.75 0 01-1.1 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </form>
                </header>

                <div className="p-5">
                  <Chart options={incomeExpensesOptions} series={incomeExpensesSeries} type="bar" height={350} />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-lg">
                <header className="flex items-start justify-between p-5">
                  <div>
                    <h2 className="text-md font-semibold text-gray-700 dark:text-white">Income vs Expenses</h2>
                    <p className="text-gray-500 dark:text-gray-300 text-sm">Balance by date</p>
                  </div>
                  <form className="relative w-[150px]">
                    <select className="w-full px-4 py-2 pr-10 text-sm border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 appearance-none">
                      {categories.map((category: string, index: number) => (
                        <option key={index} value={category}>{category}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                      <svg className="w-4 h-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.1 1.02l-4.25 4.65a.75.75 0 01-1.1 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </form>
                </header>

                <div className="p-5">
                  <Chart options={options} series={series} type="area" height={350} />
                </div>
              </div>
            </div>

            <div className="bg-white w-full dark:bg-gray-900 dark:border-gray-800 rounded-lg p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Transaction History
              </h2>

              <div className="mb-6 relative">
                <input
                  type="text"
                  placeholder="Search Transactions..."
                  className="w-full pl-19 pr-4 rounded-ig border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              </div>

              <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
                style={{ maxHeight: "600px", overflow: "scroll" }}>
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider 
                      cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 transition-colors"
                        onClick={() => handleSort("recepient")}>
                        Recepient {renderSortIcon("recepient")}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-under">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-under">Type</th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider 
                      cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 transition-colors"
                        onClick={() => handleSort("amount")}>
                        Amount {renderSortIcon("amount")}
                      </th>

                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider 
                      cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 transition-colors"
                        onClick={() => handleSort("status")}>
                        Status {renderSortIcon("status")}
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider 
                      cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 transition-colors">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredAndSortedTransactions.length > 0 ? (
                      filteredAndSortedTransactions.map((transaction) => (
                        <tr key={transaction.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                            <div className="flex flex-col">
                              <span>{transaction.recepientTitle}</span>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{transaction.recepientDate}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                            {transaction.transactionId}
                          </td>

                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                            {transaction.type}
                          </td>
                          <td
                            className={`px-6 py-4 whitespace-nowrap text-sm font-semibold text-right ${transaction.amount.startsWith("-")
                                ? "text-red-600 dark:text-red-400"
                                : "text-green-600 dark:text-green-400"
                              }`}
                          >
                            {transaction.amount}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[transaction.status]
                                }`}
                            >
                              {transaction.status}
                            </span>
                          </td>
                          
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-medium relative">
                            <button
                              onMouseEnter={() =>
                                setOpenDropdownId(
                                  openDropdownId === transaction.id
                                    ? null
                                    : transaction.id
                                )
                              }
                              onMouseLeave={() => setOpenDropdownId(null)}
                              className="text-gray-500 dark:text-gray-400 w-fit hover:text-gray-700 dark:hover:text-gray-200 p-2 dark:bg-gray-700 cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                              aria-label="Transaction actions"
                            >
                              <MoreVertical size={18} />
                              {openDropdownId === transaction.id && (
                                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20">
                                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer">
                                    View Details
                                  </button>
                                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer">
                                    Edit
                                  </button>
                                  <button
                                    onClick={() =>
                                      handleDeleteTransaction(transaction.id)
                                    }
                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </div>
                              )}
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <div></div>
                    )}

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

export default Dashboard;
