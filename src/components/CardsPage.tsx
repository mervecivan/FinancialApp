import React, { useState, useRef, useEffect, useMemo } from "react";
import { Navbar, Sidebar } from "@/components";
import { useSidebar } from "@/context/SidebarContext";
import { back2, back3, card1, card2, card3, card4, card5, card6, card7, card8, card9, totalCards, activeCards, disabledCards } from "../assets"

import { ChevronLeft, ChevronRight, Search, MoveUp, MoveDown, CircleCheck, Pause, CircleX, XCircle, CheckCircle, Clock } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Link } from "react-router-dom";

const stats = [
    {
        title: "Total Cards",
        value: "1,250",
        statusIcon: totalCards,
    },
    {
        title: "Active Cards",
        value: "250",
        statusIcon: activeCards,
    },
    {
        title: "Disabled Cards ",
        value: "5,223",
        statusIcon: disabledCards,
    },
]

const cards = [
    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },

    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },
    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },
    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },
    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },
    {
        name: "Karthik P",
        number: "4642 3489 9867 7632",
        valid: "11/15",
        expiry: "03/25",
        cvv: "...",
        backgroundImage: "https://1.imgur.com/kGkSg1v.png",
        logo: "https://i.imgur.com/bbPHJVe.png",
    },
];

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
};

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

const CardsPage = () => {
    const { isSidebarOpen, isMobile } = useSidebar()
    const [searchTerm, setSearchTerm] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

    const itemsPerPage = 10
    const [isOpen, setIsOpen] = useState(false)
    const modalRef = useRef<HTMLDivElement | null>(null)
    const openModal = () => setIsOpen(true)
    const closeModal = () => setIsOpen(false)


   const getStatusStyles = (status: string) => {
        switch (status.toLowerCase()) {
            case "active":
                return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300";
            case "pause":
                return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:yellow-300";
            case "disable":
                return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300";
            default:
                return "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300";
        }
    } 

    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case "active":
                return <CircleCheck size={16} className="mr-1" />;

            case "pause":
                return <Pause size={16} className="mr-1" />;

            case "disable":
                return <CircleX size={16} className="mr-1" />;

            default:
                return <CircleCheck size={16} className="mr-1" />;
        }
    }

    const filteredCards = useMemo(() => {
        return allBankCards.filter(
            (card) =>
                card.cardType
                    .toLocaleLowerCase()
                    .includes(searchTerm.toLocaleLowerCase()) ||
                card.cardNumberEnding.includes(searchTerm) ||
                card.fullCardNumber
                    .replace(/\s/g, "")
                    .includes(searchTerm.replace(/\s/g, ""))
        );
    }, [searchTerm])

    const totalPages = Math.ceil(filteredCards.length / itemsPerPage)
    const currentCards = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage
        const endIndex = startIndex + itemsPerPage;
        return filteredCards.slice(startIndex, endIndex)
    }, [filteredCards, currentPage, itemsPerPage])

    const paginate = (pageNumber: number) => {
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    }

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                closeModal()
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside)
        }

        return () => {
            document.addEventListener("mousedown", handleClickOutside)
        }
    }, [isOpen])

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
            <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />

            <div
                className={`flex flex-col flex-1 transition-all duration-300 ${isMobile
                    ? "w-full ml-0"
                    : isSidebarOpen
                        ? "ml-[270px] w-[calc(100%-270px)]"
                        : "ml-[85px] w-[calc(100%-85px)]"
                    }`}
            >
                <Navbar />

                <main className="flex-1 p-6 overflow-y-auto">
                    <div className="max-w-[1300px] mx-auto px-5">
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

                        <div className="w-full items-center">
                            <div className="flex flex-col md:flex-row justify-start items-center gap-6">
                                <div className="w-full items-center mt-10">
                                    <Carousel opts={{
                                        align: "start",
                                        loop: true,
                                        dragFree: true,
                                        slidesToScroll: 2,
                                    }}
                                        plugins={[
                                            Autoplay({
                                                delay: 2000,
                                                stopOnInteraction: false,
                                            }),
                                        ]}
                                        className="w-full max-w-4xl">
                                        <CarouselContent>
                                            {cards.map((card, index) => (
                                                <CarouselItem
                                                    key={index}
                                                    className="basis-full sm:basis-1/2 md:basis-1/1 lg:basis-1/2">
                                                    <div className="h-60 m-auto bg-red-100 rounded-lg relative text-white">
                                                        <img className="relative object-cover w-full h-full rounded-lg"
                                                            alt="Card Background"
                                                            src={card.backgroundImage} />
                                                        <div className="w-full px-8 absolute top-8">
                                                            <div className="flex justify-between">
                                                                <div>
                                                                    <p className="font-light">Name</p>
                                                                    <p className="font-medium tracking-widest">{card.name}</p>
                                                                </div>
                                                                <img src={card.logo} className="w-14 h-14" alt="Card Logo" />
                                                            </div>
                                                            <div className="pt-1">
                                                                <p className="font-light">Card Number</p>
                                                                <p className="font-medium tracking-wider">{card.number}</p>
                                                            </div>
                                                            <div className="pt-6 pr-6">
                                                                <div className="flex justify-between">
                                                                    <div>
                                                                        <p className="font-light text-xs">Valid</p>
                                                                        <p className="font-medium tracking-wider">{card.valid}</p>
                                                                    </div>
                                                                    <div>
                                                                        <p className="font-light text-xs">Expiry</p>
                                                                        <p className="font-medium tracking-wider text-sm">{card.expiry}</p>
                                                                    </div>
                                                                    <div>
                                                                        <p className="font-light text-xs">CVV</p>
                                                                        <p className="font-bold tracking-wider text-sm">{card.cvv}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </CarouselItem>
                                            ))}
                                        </CarouselContent>
                                    </Carousel>
                                </div>

                                <div className="flex justify-center items-center w-full md:w-auto mt-9">
                                    <div onClick={openModal}
                                        className="flex flex-col justify-center items-center cursor-pointer bg-green-50 dark:bg-gray-800 border border-1 border-gray-300 dark:border-green-700 border border-dashed border-green-300 rounded-xl w-full md:w-96 h-60 space-y-2 shaow-sm dark:shadow-lg transition">
                                        <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold">
                                            +
                                        </div>
                                        <p className="text-gray-700 dark:text-white font-semibold">
                                            Add New Credit Card
                                        </p>
                                        <p className="text-green-500 font-semibold">Add Now</p>
                                    </div>

                                    {isOpen && (
                                        <div className="fixed inset-0 bg-[#000000a2] bg-opacity-10 flex items-center justify-center z-200">
                                            <div
                                                ref={modalRef}
                                                className="bg-white dark:bg-gray-900 rounded-lg p-6 w-96 relative shadow-lg animate-fadeIn"
                                            >
                                                <button
                                                    onClick={closeModal}
                                                    className="absolute top-2 right-2 text-gray-500 dark:text-gray-300 hover:text-gray-700 text-xl cursor-pointer"
                                                >
                                                    <XCircle />
                                                </button>
                                                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                                                    Add Bank Card
                                                </h2>

                                                <form className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 dark:text-white">
                                                            Cardholder Name
                                                        </label>
                                                        <input
                                                            type="text"
                                                            placeholder="e.g John Doe"
                                                            className="mt-1 block w-full py-2 px-3 dark:text-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                                                        />
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 dark:text-white">
                                                            Card Number
                                                        </label>
                                                        <input
                                                            type="number"
                                                            placeholder="XXXX XXXX XXXX XXXX"
                                                            className="mt-1 block w-full py-2 px-3 dark:text-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                                                        />
                                                    </div>

                                                    <div className="flex gap-4">
                                                        <div className="w-1/2">
                                                            <label className="block text-sm font-medium text-gray-700 dark:text-white">
                                                                Expiry
                                                            </label>
                                                            <input
                                                                type="number"
                                                                placeholder="MM/YY"
                                                                className="mt-1 block w-full py-2 px-3 dark:text-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                                                            />
                                                        </div>
                                                        <div className="w-1/2">
                                                            <label className="block text-sm font-medium text-gray-700 dark:text-white">
                                                                CVV
                                                            </label>
                                                            <input
                                                                type="number"
                                                                placeholder="..."
                                                                className="mt-1 block w-full py-2 px-3 dark:text-gray-100 border border-gray-300 rounded-md focus:outline-none focus:ring-green-500 focus:border-green-500"
                                                            />
                                                        </div>
                                                    </div>

                                                    <button
                                                        type="submit"
                                                        className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition cursor-pointer"
                                                    >
                                                        Add Card
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/*Cards Table */}

                            <div className="mt-5 bg-white shadow-sm p-5 rounded-lg dark:bg-gray-900 dark:shadow-lg dark:border border-gray-800 text-gray-800 text-gray-900 dark:text-gray-100 font-sans">
                                <div className="container mx-auto py-2">
                                    <div className="flex flex-col md:flex-row items-center justify-between gap-3 w-full mb-4">
                                        <h1 className="text-2xl font-bold text-center text-gray-700 dark:text-white">
                                            Your Cards
                                        </h1>

                                        <div className="relative w-full md:max-w-sm lg:max-w-lg">
                                            <input
                                                type="text"
                                                placeholder="Search cards by type, number..."
                                                className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white outline-none"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                            />
                                            <Search
                                                size={18}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-white dark:bg-gray-800 h-[500px] overflow-auto ">
                                        <table className="relative z-0 min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                            <thead className="bg-gray-50 dark:bg-gray-700 sticky top-[-4px] z-40">
                                                <tr className="whitespace-nowrap">
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                        Card
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                        Current Balance
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                        Total Txn
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                        Status
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                                                        Actions
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                                {currentCards.map((card) => (
                                                    <tr
                                                        key={card.id}
                                                        className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
                                                    >
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <Link
                                                                to={`/cards/${card.id}`}
                                                                className="flex items-center group"
                                                            >
                                                                <img
                                                                    src={card.frontImage}
                                                                    className="max-w-25 mr-2 rounded-lg shadow-sm"
                                                                    alt={`${card.cardType} front`}
                                                                    onError={(e) => {
                                                                        const img = e.currentTarget as HTMLImageElement;
                                                                        img.onerror = null;
                                                                        img.src =
                                                                            "https://placehold/co/100x60/CCCCCC/888888?text=Card+Error";
                                                                    }}
                                                                />

                                                                <div>
                                                                    <div className="text-md font-medium text-gray-900 dark:text-white">
                                                                        {card.cardType}
                                                                    </div>
                                                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                                                        **** **** {card.cardNumberEnding}
                                                                    </div>
                                                                </div>
                                                            </Link>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                                                            $
                                                            {card.currentBalance.toLocaleString("en-US", {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            })}
                                                        </td>

                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                                                            $
                                                            {card.totalTxn.toLocaleString("en-US", {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            })}
                                                        </td>

                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <span
                                                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles(
                                                                    card.status
                                                                )}`}
                                                            >
                                                                {getStatusIcon(card.status)}
                                                                {card.status}
                                                            </span>
                                                        </td>

                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                            <Link
                                                                to={`/cards/${card.id}`}
                                                                className="text-blue-600 dark:text-indigo-400 hover:text-blue-900 dark:hover:text-indigo-400 transition-colors"
                                                            >
                                                                View Details
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    {totalPages > 1 && (
                                        <div className="flex justify-center items-center space-x-2 mt-8">
                                            <button
                                                onClick={() => paginate(currentPage - 1)}
                                                disabled={currentPage === 1}
                                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                aria-label="Previous page"
                                            >
                                                <ChevronLeft size={20} />
                                            </button>
                                            {Array.from({ length: totalPages }, (_, i) => (
                                                <button
                                                    key={i + 1}
                                                    onClick={() => paginate(i + 1)}
                                                    className={`px-4 py-2 rounded-full font-semibold transition-colors ${currentPage === i + 1
                                                            ? "bg-blue-600 dark:bg-indigo-600 text-white"
                                                            : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
                                                        }`}
                                                >
                                                    {i + 1}
                                                </button>
                                            ))}
                                            <button
                                                onClick={() => paginate(currentPage + 1)}
                                                disabled={currentPage === totalPages}
                                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                                aria-label="Next page"
                                            >
                                                <ChevronRight size={20} />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default CardsPage;
