import React, { useState, useEffect, useMemo, type ReactNode } from "react";
import { Link, useParams } from 'react-router-dom'
import { Navbar, Sidebar } from "@/components";
import { useSidebar } from "@/context/SidebarContext";
import { back2, back3, card1, card2, card3, card4, card5, card6, card7, card8, card9, totalCards, activeCards, disabledCards } from "../assets"
import { ChevronDown, ChevronLeft, ChevronUp, CircleCheck, CircleX, Eye, EyeOff, MoreVertical, Pause, Search } from "lucide-react";

const cardImages = [
  card1,
  card2,
  card3,
  card4,
  card5,
  card6,
  card7,
  card8,
  card9,
];

const cardRearImages = [back2, back3];

const generateCardTransactions = (cardId: string, count: number) => {
  const transactions = [];
  const titles = [
    "Online Subscription",
    "Coffee Shop Purchase",
    "Grocery Store",
    "Utility Bill",
    "Ride Share Fare",
    "Fast Food",
    "Movie Ticket",
    "Book Purchase",
    "Software License",
    "Electronics Store",
    "Gym Fee",
    "Parking Fee",
    "Restaurant Meal",
    "Flight Ticket",
    "Hotel Stay",
    "Gift Shop",
    "Online Course",
    "Music Streaming",
    "Game Purchase",
    "Hardware Upgrade",
    "Donation",
    "Charity Event",
    "Consulting Service",
    "Car Maintenance",
    "Pet Supplies",
    "Garden Tools",
    "Home Repair",
    "Craft Supplies",
    "Art Supplies",
  ];
  const types = [
    "Debit",
    "Credit",
    "Transfer In",
    "Transfer Out",
    "Payment",
    "Refund",
  ];
  const statuses = [
    "Successful",
    "Pending",
    "Failed",
    "Completed",
    "Cancelled",
  ];
  const baseAmounts = [
    100, 250, 50, 120, 300, 75, 200, 400, 150, 500, 90, 180, 70, 220,
  ];

  for (let i = 1; i <= count; i++) {
    const randomTitle = titles[Math.floor(Math.random() * titles.length)];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    const randomAmount =
      baseAmounts[Math.floor(Math.random() * baseAmounts.length)] *
      (Math.floor(Math.random() * 10) + 1); // Scale amount
    const isDebit =
      randomType === "Debit" ||
      randomType === "Transfer Out" ||
      randomType === "Payment";
    const displayAmount = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(randomAmount);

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
      year: "numeric",
    });
    const formattedTime = date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

    transactions.push({
      txnId: `${cardId}-txn-${1000 + i}`,
      description: randomTitle,
      date: `${formattedDate} ${formattedTime}`,
      type: randomType,
      amount: isDebit ? `-${displayAmount}` : `+${displayAmount}`,
      rawAmount: isDebit ? -randomAmount : randomAmount,
      status: randomStatus,
    });
  }
  return transactions;
}

type Transaction = {
  txnId: string;
  description: string;
  date: string;
  type: string;
  amount: string;
  rawAmount: number;
  status: string;
}


const generateCard = (index: number) => {
  const brands = [
    "mastercard",
    "visa",
    "amex",
    "discover",
    "unionpay",
    "jcb",
    "rupay",
  ];
  const cardTypes = [
    "Platinum",
    "Infinite",
    "Gold",
    "Classic",
    "Titanium",
    "Signature",
    "Black",
    "Rewards",
    "Business",
    "Student",
  ];

  const currencies = ["USD", "EUR", "GBP", "JPY", "CNY", "INR", "CAD"];
  const issuers = [
    "Global Bank Inc.",
    "Premier Financials",
    "Amex Bank",
    "Discover Bank",
    "Payoneer Global",
    "Bank of China",
    "JCB International",
    "National Payments Corporation of India",
    "BNP Paribas",
    "Barclays Bank",
    "Chase Bank",
    "Commonwealth Bank",
    "Lloyds Bank",
    "Crédit Agricole",
    "Capital One",
    "Deutsche Bank",
    "Wells Fargo",
    "CIBC",
    "TD Bank",
    "Local Bank",
  ];
  const statuses = ["Active", "Blocked", "Pending"];

  const randomBrand = brands[Math.floor(Math.random() * brands.length)];
  const randomType = cardTypes[Math.floor(Math.random() * cardTypes.length)];
  const randomCurrency =
    currencies[Math.floor(Math.random() * currencies.length)];
  const randomIssuer = issuers[Math.floor(Math.random() * issuers.length)];
  const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

  const id = `card-${index + 1}`;
  const cardNumberEnding = Math.floor(1000 + Math.random() * 9000).toString();
  const fullCardNumber = `XXXX XXXX XXXX ${cardNumberEnding}`;
  const expiryMonth = String(Math.floor(Math.random() * 12) + 1).padStart(
    2,
    "0"
  );
  const expiryYear = String(24 + Math.floor(Math.random() * 8));
  const expiryDate = `${expiryMonth}/${expiryYear.slice(-2)}`;
  const cvv = String(Math.floor(100 + Math.random() * 900));
  const pin = String(Math.floor(1000 + Math.random() * 9000));
  const currentBalance = parseFloat((Math.random() * 1000000).toFixed(2));
  const totalTxn = parseFloat((Math.random() * 200000).toFixed(2));
  const dailyLimit = `$${(Math.floor(Math.random() * 9) + 1) * 100000},000`;

  const imageIndex = index % cardImages.length;
  const imageRearIndex = index % cardRearImages.length;
  const frontImg = cardImages[imageIndex];
  const backImg = cardRearImages[imageRearIndex];

  const benefits = [
    "Cash Back Rewards",
    "Travel Insurance",
    "Purchase Protection",
    "No Annual Fee",
    "Airport Lounge Access",
    "Concierge Service",
    "Fraud Protection",
    "Extended Warranty",
    "Global Acceptance",
    "Exclusive Offers",
    "Emergency Services",
    "Contactless Payments",
  ]
    .sort(() => 0.5 - Math.random())
    .slice(0, Math.floor(Math.random() * 4) + 2);

  return {
    id: id,
    cardType: `${randomBrand} ${randomType}`,
    cardBrand: randomBrand,
    currency: randomCurrency,
    cardNumberEnding: cardNumberEnding,
    fullCardNumber: fullCardNumber,
    expiryDate: expiryDate,
    cvv: cvv,
    pin: pin,
    currentBalance: currentBalance,
    totalTxn: totalTxn,
    status: randomStatus,
    dailyLimit: dailyLimit,
    frontImage: frontImg,
    backImage: backImg,
    backgroundImage: backImg,
    logo: `https://www.google.com/s2/favicons?domain=${randomBrand}.com&sz=128`,
    name: "Customer Name",
    number: `XXXX XXXX XXXX ${cardNumberEnding}`,
    valid: `${String(Math.floor(Math.random() * 12) + 1).padStart(
      2,
      "0"
    )}/${String(19 + Math.floor(Math.random() * 5))}`,
    description: `A versatile ${randomType} card from ${randomIssuer}, designed for all your ${randomCurrency} needs.`,
    issuer: randomIssuer,
    benefits: benefits,
    transactions: generateCardTransactions(
      id,
      Math.floor(Math.random() * 30) + 10
    ),
  }
}

const allBankCards = Array.from({ length: 25 }, (_, i) => generateCard(i));

const getTransactionStatusStyles = (status: string) => {
  switch (status) {
    case "Successfull":
      return "bg-green-100 text-green-600";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "failed":
      return "bg-red-100 text-red-500";
    case "Completed":
      return "bg-blue-100 text-blue-600";
    case "Cancelled":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

const getTransactionStatusIcon = (status: string) => {
  switch (status) {
    case "active":
      return ""

    case "pause":
      return ""

    case "failed":
      return ""

    case "Completed":
      return ""

    case "Cancelled":
      return ""

    default:
      return ""
  }
}

const CardDetails = () => {
  const { cardId } = useParams()
  const [cardDetails, setCardDetails] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCardNumber, setShowCardNumber] = useState(false)
  const [showCvv, setShowCvv] = useState(false)
  const [showPin, setShowPin] = useState(false)
  const [cardTransactions, setCardTransactions] = useState<Transaction[]>([])
  const [transactionSearchTerm, setTransactionSearchTerm] = useState("")
  const [txnSortBy, setTxnSortBy] = useState<string | null>(null)
  const [txnSortOrder, setTxnSortOrder] = useState("asc")
  const [openTxnDropdownId, setOpenTxnDropdownId] = useState<string | null>(null)

  const { isSidebarOpen, isMobile } = useSidebar();

  interface Transaction {
    date: ReactNode;
    txnId: string
    description: string
    type: string
    amount: string
    status: string
  }

  useEffect(() => {
    setLoading(true)
    setError(null)
    setCardDetails(null)
    setCardTransactions([])

    if (cardId) {
      const foundCard = allBankCards.find((card) => card.id === cardId)
      if (foundCard) {
        setCardDetails(foundCard)
        setCardTransactions(foundCard.transactions || [])
      } else {
        setError(`Card with Id "${cardId}" not found`)
      }
      setLoading(false)
    } else {
      setLoading(false)
      setError("No Card ID provided in the URI")
    }
  }, [cardId])

  const filteredAndSortedTransactions = useMemo(() => {
    let currentTxns = [...cardTransactions]
    if (transactionSearchTerm) {
      currentTxns = currentTxns.filter(
        (txn) =>
          txn.description.toLowerCase().includes(transactionSearchTerm.toLowerCase()) ||
          txn.txnId.toLowerCase().includes(transactionSearchTerm.toLowerCase()) ||
          txn.type.toLowerCase().includes(transactionSearchTerm.toLowerCase()) ||
          String(txn.amount).toLowerCase().includes(transactionSearchTerm.toLowerCase())
      )
    }

    if (txnSortBy) {
      currentTxns.sort((a, b) => {
        let comparison = 0
        if (txnSortBy === "description") {
          comparison = a.description.localeCompare(b.description)
        } else if (txnSortBy === "amount") {
          const amountA = parseFloat(a.amount.replace(/[^0-9.-]+/g, ""))
          const amountB = parseFloat(b.amount.replace(/[^0-9.-]+/g, ""))
          comparison = amountA - amountB
        } else if (txnSortBy === "status") {
          comparison = a.status.localeCompare(b.status)
        }
        return txnSortOrder === "asc" ? comparison : -comparison
      })
    }
    return currentTxns;
  }, [cardTransactions, transactionSearchTerm, txnSortBy, txnSortOrder])

  const handleTxnSort = (column: string) => {
    if (txnSortBy === column) {
      setTxnSortOrder(txnSortOrder === "asc" ? "desc" : "asc");
    } else {
      setTxnSortBy(column);
      setTxnSortOrder("asc");
    }
  };

  const renderTxnSortIcon = (column: string | null) => {
    if (txnSortBy === column) {
      return txnSortOrder === "asc" ? (
        <ChevronUp size={16} className="ml-1" />
      ) : (
        <ChevronDown size={16} className="ml-1" />
      );
    }
    return null;
  };

  const handleDeleteTransaction = (txnIdToDelete: string) => {
    setCardTransactions((prevTxns) =>
      prevTxns.filter((txn) => txn.txnId !== txnIdToDelete)
    );
    setOpenTxnDropdownId(null);
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-700 dark:text-gray-300 min-h-screen flex items-center justify-center">
        Loading Card details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400 min-h-screen flex items-center justify-center flex-col">
        <p className="mb-4">Error: {error} </p>

        <Link
          to="/cards"
          className="text-blue-60:hover:underline inline-flex items-center"
        >
          <ChevronLeft size={16} className="mr-1" /> Go back to cards
        </Link>
      </div>
    );
  }

  if (!cardDetails) {
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400 min-h-screen flex items-center justify-center flex-col">
        <p>No card details available for this ID. </p>

        <Link
          to="cards"
          className="text-blue-60:hover:underline inline-flex items-center"
        >
          <ChevronLeft size={16} className="mr-1" /> Go back to cards
        </Link>
      </div>
    );
  }

  const {
    cardType,
    cardNumberEnding,
    fullCardNumber,
    balance,
    currency,
    description,
    frontImage,
    backImage,
    benefits,
    issuer,
    expiryDate,
    cvv,
    pin,
  } = cardDetails;

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />
      <div
        className={`transition-all duration-300 min-h-fit dark:bg-gray-900 pb-10 ${
          isMobile
            ? isSidebarOpen
              ? "w-[calc(100%-0px)]"
              : "w-[calc(100%-0px)]"
            : isSidebarOpen
            ? "w-[calc(100%-270px)] ml-[270px]"
            : "w-[calc(100%-80px)] ml-[85px]"
        }`}
      >
        <Navbar />
        <main>
          <div className="max-w-[1300px] mx-auto px-5">
            <div className="dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-inter">
              <div className="mx-auto bg-white dark:bg-gray-900 rounded-lg shadow-sm dark:shadow-lg dark:border border-gray-800 p-6 md:p-8 space-y-10">
                <section>
                  <h1 className="text-2xl font-medium text-green-600 dark:text-green-400 mb-6">
                    {cardType} Details
                  </h1>

                  <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
                    {frontImage && (
                      <div className="flex flex-col items-center shadow-sm dark:border dark:border-gray-800 dark:shadow-xl rounded-lg p-3 w-full">
                        <img
                          src={frontImage}
                          alt={`${cardType} Front`}
                          className="w-full max-w-sm rounded-xl object-cover"
                          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "https://placehold.co/400x250/CCCCCC/888888?text=Image+Error";
                          }}
                        />
                        <p className="mt-2 text-md text-gray-600 dark:text-gray-300">
                          Front View
                        </p>
                      </div>
                    )}

                    {backImage && (
                      <div className="flex flex-col items-center shadow-sm dark:border dark:border-gray-800 dark:shadow-xl rounded-lg p-3 w-full">
                        <img
                          src={backImage}
                          alt={`${cardType} Front`}
                          className="w-full max-w-sm rounded-xl object-cover"
                          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "https://placehold.co/400x250/CCCCCC/888888?text=Image+Error";
                          }}
                        />
                        <p className="mt-2 text-md text-gray-600 dark:text-gray-300">
                          Back View
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg mb-6">
                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm">
                      <span className="font-semibold block text-gray-700 dark:text-gray-300">
                        Card Type:
                      </span>
                      <span className="dark:text-white">{cardType}</span>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm">
                      <span className="font-semibold block text-gray-700 dark:text-gray-300">
                        Issuer:
                      </span>
                      <span className="dark:text-white">{issuer}</span>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm">
                      <span className="font-semibold block text-gray-700 dark:text-gray-300">
                        Current Balance:
                      </span>
                      <span className="dark:text-white">
                        {balance} {currency}
                      </span>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm">
                      <span className="font-semibold block text-gray-700 dark:text-gray-300">
                        Expiry Date:
                      </span>
                      <span className="dark:text-white">{expiryDate}</span>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm flex items-center justify-between">
                      <div>
                        <span className="font-semibold block text-gray-700 dark:text-gray-300">
                          Card Number:
                        </span>
                        <span className="dark:text-white">
                          {showCardNumber
                            ? fullCardNumber
                            : `**** **** **** ${cardNumberEnding} `}
                        </span>
                      </div>
                      <button
                        onClick={() => setShowCardNumber(!showCardNumber)}
                        className="p-1 rounded-full text-gray-500 hover:bg-gray-600 dark:text-gray-400 transition-colors"
                        aria-label={
                          showCardNumber
                            ? "Hide card number"
                            : "show card number"
                        }
                      >
                        {showCardNumber ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm flex items-center justify-between">
                      <div>
                        <span className="font-semibold block text-gray-700 dark:text-gray-300">
                          CVV:
                        </span>
                        <span className="dark:text-white">
                          {showCvv ? cvv : "***"}
                        </span>
                      </div>
                      <button
                        onClick={() => setShowCvv(!showCvv)}
                        className="p-1 rounded-full text-gray-500 hover:bg-gray-600 dark:text-gray-400 transition-colors"
                        aria-label={showCvv ? "Hide CVV" : "show CVV"}
                      >
                        {showCvv ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>

                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm flex items-center justify-between">
                      <div>
                        <span className="font-semibold block text-gray-700 dark:text-gray-300">
                          Pin:
                        </span>
                        <span className="dark:text-white">
                          {showPin ? cvv : "***"}
                        </span>
                      </div>
                      <button
                        onClick={() => setShowPin(!showPin)}
                        className="p-1 rounded-full text-gray-500 hover:bg-gray-600 dark:text-gray-400 transition-colors"
                        aria-label={showPin ? pin : "***"}
                      >
                        {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>

                  <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm text-lg mb-6">
                    <span className="font-semibold block text-gray-700 dark:text-gray-300">
                      Description:
                    </span>
                    <p className="mt-1 dark:text-white">{description} </p>
                  </div>
                  {benefits && benefits.length > 0 && (
                    <div className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg p-4 rounded-lg shadow-sm text-lg mb-6">
                      <h3 className="text-xl font-bold dark:text-white mb-2">
                        Key Benefits:
                      </h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                        {benefits.map((benefit: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined, index: React.Key | null | undefined) => (
                          <li key={index}>{benefit} </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link
                    to="/cards"
                    className="mt-8 inline-flex items-center bg-green-400 text-white py-3 px-6 rounded-lg hover:bg-green-500 transition-colors shadow-md "
                  >
                    <ChevronLeft size={20} className="mr-2" />
                    Back to Cards List
                  </Link>
                </section>

                <section className="mt-10">
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-5">
                    Transaction History for {cardType}
                  </h2>

                  <div className="mb-6 relative">
                    <input
                      type="text"
                      placeholder="Search transactions (description, ID, type, amount)..."
                      value={transactionSearchTerm}
                      onChange={(e) => setTransactionSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 darkLbg-gray-900 dark:border dark:border-gray-800 dark:shadow-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 dark:focus:ring-inidigo-500 outline-none transition-colors"
                    />
                    <Search
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                    />
                  </div>

                  <div
                    className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
                    style={{ maxHeight: "400px", overflowY: "scroll" }}
                  >
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                      <thead className="dark:bg-gray-900 dark:border dark:border-gray-800 dark:shaow-lg sticky top-0 z-10">
                        <tr>
                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 
                          transition-colors"
                            onClick={() => handleTxnSort("description")}
                          >
                            Description {renderTxnSortIcon("description")}
                          </th>

                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider"
                          >
                            Date
                          </th>

                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider"
                          >
                            Type
                          </th>

                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 
                          transition-colors"
                            onClick={() => handleTxnSort("amount")}
                          >
                            Amount {renderTxnSortIcon("amount")}
                          </th>

                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-indigo-400 
                          transition-colors"
                            onClick={() => handleTxnSort("status")}
                          >
                            Status {renderTxnSortIcon("status")}
                          </th>

                          <th
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 
                          uppercase tracking-wider"
                          >
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredAndSortedTransactions.length > 0 ? (
                          filteredAndSortedTransactions.map((transaction) => (
                            <tr
                              key={transaction.txnId}
                              className="dark:border dark:border-gray-800 dark:shadow-gray-700 transition-colors"
                            >
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                <div className="flex flex-col">
                                  <span>{transaction.description}</span>
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {transaction.txnId}
                                  </span>
                                </div>
                              </td>

                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                                {transaction.date}
                              </td>

                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                                {transaction.type}
                              </td>

                              <td
                                className={` px-6 py-4 whitespace-nowrap text-sm font-semibold text-right ${
                                  transaction.amount.startsWith("-")
                                    ? "text-red-600 dark:text-red-400"
                                    : "text-green-600 dark:text-green-400"
                                } `}
                              >
                                {transaction.amount}
                              </td>

                              <td className=" px-6 py-4 whitespace-nowrap">
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-xs font-medium  ${getTransactionStatusStyles(
                                    transaction.status
                                  )}`}
                                >
                                  {getTransactionStatusIcon(transaction.status)}
                                  {transaction.status}
                                </span>
                              </td>

                              <td className=" px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                                <button
                                  onMouseEnter={() =>
                                    setOpenTxnDropdownId(
                                      openTxnDropdownId === transaction.txnId
                                        ? null
                                        : transaction.txnId
                                    )
                                  }
                                  onMouseLeave={() => {
                                    setOpenTxnDropdownId(null);
                                  }}
                                  className="text-gray-500 dark:text-gray-400 p-2 hover:text-gray-700 dark:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                                  aria-label="Transaction actions"
                                >
                                  <MoreVertical size={18} />

                                  {openTxnDropdownId === transaction.txnId && (
                                    <div className="absolute right-5 mt-1 w-40 bg-white dark:bg-gray-700 rounded-md shadow-lg z-5">
                                      <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600">
                                        View Details
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleDeleteTransaction(
                                            transaction.txnId
                                          )
                                        }
                                        className="block w-full text-left px-4 py-2 text-sm text-red-700 dark:text-red-300 hover:bg-gray-100 dark:hover:bg-gray-600"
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
                          <tr>
                            <td
                              colSpan={6}
                              className="px-6 py-4 text-center text-gray-500 dark:text-gray-400"
                            >
                              No transaction found for this card matching your
                              criteria
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default CardDetails;
