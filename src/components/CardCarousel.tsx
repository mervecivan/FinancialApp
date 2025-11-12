import * as React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';

import { back2, back3, card1, card2, card3, card4, card5, card6, card7, card8, card9, totalCards, activeCards, disabledCards } from "../assets"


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


const cardRearImages = [back2, back3];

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

export default function CarouselPage() {
    return (
        <Carousel
            opts={{
                align: 'start',
            }}
            className="w-full max-w-sm"
        >
            <CarouselContent>
                {Array.from({ length: 5 }).map((_, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <div className="p-1">
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-6">
                                    <span className="text-3xl font-semibold">{index + 1}</span>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
}
