import React, { useState, useMemo, type ChangeEvent } from "react";
import { Navbar, Sidebar } from ".";
import { useSidebar } from "../context/SidebarContext";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import {
    DollarSign,
    Euro,
    Bitcoin,
    JapaneseYen,
    CreditCard,
    Banknote,
    TrendingUp,
    Wallet,
    ChartColumn,
} from "lucide-react";


interface CurrencyCard {
    title: string;
    value: string;
    icon: React.ReactNode;
    trend: string;
}

interface StatCard {
    title: string;
    value: string;
    icon: React.ReactNode;
    description: string;
}

const allMonths = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December",
];

const fullYearIncomeExpensesData = {
    Income: [40, 50, 60, 70, 65, 72, 68, 75, 77, 79, 81, 85],
    Expenses: [20, 30, 25, 30, 32, 31, 33, 34, 35, 36, 37, 39],
};

const fullYearDailyTransferData = allMonths.map((_, monthIndex) => ({
    TransferIn: [31 + monthIndex * 3, 40 - monthIndex, 28 + monthIndex * 2, 51, 42, 109, 100],
    TransferOut: [11 + monthIndex * 2, 32 - monthIndex, 45, 32, 34 + monthIndex, 52, 41],
}));

const areaChartCategories = [
    "2018-09-19T00:00:00.000Z", "2018-09-19T01:00:00.000Z", "2018-09-19T02:00:00.000Z",
    "2018-09-19T03:00:00.000Z", "2018-09-19T04:00:00.000Z", "2018-09-19T05:00:00.000Z",
    "2018-09-19T06:00:00.000Z",
];


const baseIncomeExpensesOptions: ApexOptions = {
    chart: { type: "bar", stacked: false, height: 350, toolbar: { show: false } },
    xaxis: { categories: allMonths, labels: { style: { colors: '#6B7280' } } },
    colors: ["#00E396", "#5145ff"],
    legend: { position: "top" as const, horizontalAlign: 'right', labels: { colors: '#9CA3AF' } },
    dataLabels: { enabled: false },
    grid: { borderColor: '#374151', strokeDashArray: 3 }
};

const baseAreaChartOptions: ApexOptions = {
    chart: { height: 350, type: "area", toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
        type: "datetime",
        categories: areaChartCategories,
        labels: { style: { colors: '#6B7280' } }
    },
    tooltip: { x: { format: "dd/MM/yy HH:mm" } },
    colors: ["#5145ff", "#F97316"],
    grid: { borderColor: '#374151', strokeDashArray: 3 }
};

const currencyCards: CurrencyCard[] = [
    { title: "USD Balance", value: "$24,500", icon: <DollarSign className="text-blue-500" />, trend: "+2.5%" },
    { title: "Euro Balance", value: "$18,750", icon: <Euro className="text-red-500" />, trend: "+1.9%" },
    { title: "Yen Balance", value: "¥2,050,000", icon: <JapaneseYen className="text-green-500" />, trend: "+3.1%" },
    { title: "BTC Holdings", value: "₿0.82", icon: <Bitcoin className="text-amber-500" />, trend: "-0.5%" },
];

const statCards: StatCard[] = [
    { title: "Total Credits", value: "$45,000", icon: <CreditCard className="text-green-500" />, description: "All income this year" },
    { title: "Withdrawals", value: "$17,350", icon: <Banknote className="text-red-500" />, description: "Total spent" },
    { title: "Savings Growth", value: "+$3,200", icon: <TrendingUp className="text-emerald-500" />, description: "This quarter" },
    { title: "Wallet Balance", value: "$12,980", icon: <Wallet className="text-purple-500" />, description: "Liquid cash available" },
];

const Reports: React.FC = () => {
    const { isSidebarOpen, isMobile } = useSidebar();
    
    const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(new Date().getMonth());

    const handleMonthChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedMonthIndex(Number(e.target.value));
    };

    const { monthlySeries, monthlyOptions } = useMemo(() => {
        const currentIncome = fullYearIncomeExpensesData.Income[selectedMonthIndex];
        const currentExpenses = fullYearIncomeExpensesData.Expenses[selectedMonthIndex];
        const monthName = allMonths[selectedMonthIndex];

        const series = [
            { name: "Income", data: [currentIncome] },
            { name: "Expenses", data: [currentExpenses] },
        ];
        
        const options: ApexOptions = {
            ...baseIncomeExpensesOptions,
            xaxis: {
                ...baseIncomeExpensesOptions.xaxis,
                categories: [monthName], 
            },
        };

        return { monthlySeries: series, monthlyOptions: options };
    }, [selectedMonthIndex]);

    const dailySeries = useMemo(() => {
        const dataForSelectedMonth = fullYearDailyTransferData[selectedMonthIndex];

        return [
            { name: "Transfer In", data: dataForSelectedMonth.TransferIn },
            { name: "Transfer Out", data: dataForSelectedMonth.TransferOut },
        ];
    }, [selectedMonthIndex]);


    const ChartHeader = ({ title, subtitle, showDropdown = false }: { title: string, subtitle: string, showDropdown?: boolean }) => (
        <header className="flex items-start justify-between w-full p-5">
            <div className="w-full">
                <h2 className="text-lg font-semibold text-gray-700 dark:text-white">
                    {title}
                </h2>
                <p className="text-gray-500 dark:text-gray-200 text-sm">
                    {subtitle}
                </p>
            </div>
            {showDropdown && (
                <div className="min-w-[150px]">
                    <div className="relative w-full max-w-xs">
                        <select
                            className="w-full px-4 py-2 pr-10 text-sm border border-gray-200 dark:border-gray-700 outline-none cursor-pointer 
                                    rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 appearance-none"
                            value={selectedMonthIndex}
                            onChange={handleMonthChange}
                        >
                            {allMonths.map((month, index) => (
                                <option key={index} value={index}>
                                    {month}
                                </option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.1 1.02l-4.25 4.65a.75.75 0 01-1.1 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                            </svg>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );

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
                        <div className="min-h-screen dark:bg-gray-900 pt-5 space-y-5">
                            <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-800 dark:text-white mb-6">
                                <ChartColumn size={25} /> Financial Reports
                            </h1>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {statCards.map((stat, idx) => (
                                    <div key={idx} className="bg-white dark:bg-gray-900 dark:border dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg p-6 w-full flex items-center justify-between">
                                        <div>
                                            <h3 className="text-md font-medium dark:text-gray-100">{stat.title}</h3>
                                            <p className="text-xl font-bold mt-1 dark:text-white">{stat.value}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.description}</p>
                                        </div>
                                        <div className="text-3xl">{stat.icon}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {currencyCards.map((card, idx) => (
                                    <div key={idx} className="bg-white dark:bg-gray-900 dark:border dark:border-gray-800 rounded-lg shadow-sm dark:shadow-lg p-6 w-full flex items-center justify-between">
                                        <div>
                                            <h3 className="text-md font-medium dark:text-gray-100">{card.title}</h3>
                                            <p className="text-xl font-bold mt-1 dark:text-white">{card.value}</p>
                                            <p className={`text-sm mt-1 ${card.trend.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{card.trend}</p>
                                        </div>
                                        <div className="text-3xl">{card.icon}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                
                                <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 h-fit w-full rounded-lg">
                                    <ChartHeader
                                        title="Monthly Income vs Expenses"
                                        subtitle={`Data for ${allMonths[selectedMonthIndex]}`}
                                        showDropdown={true} 
                                    />
                                    <div className="p-5 pt-0">
                                        <Chart
                                            options={monthlyOptions} 
                                            series={monthlySeries}
                                            type="bar"
                                            height={350}
                                        />
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 h-fit w-full rounded-lg">
                                    <ChartHeader
                                        title="Recent Transfer Flow"
                                        subtitle={`Detailed flow for ${allMonths[selectedMonthIndex]}`}
                                        showDropdown={true}
                                    />
                                    <div className="flex flex-col relative p-0">
                                        <div id="chart" className="pt-0 p-5">
                                            <Chart options={baseAreaChartOptions} series={dailySeries} type="area" height={350} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Reports;