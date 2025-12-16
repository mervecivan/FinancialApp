import React, { useState, useMemo, type ChangeEvent } from "react";
import { Navbar, Sidebar } from ".";
import { useSidebar } from "@/context/SidebarContext";
import { balance, transfer, accounts } from "../assets" 
import Chart from "react-apexcharts"
import type { ApexOptions } from "apexcharts";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./Dashboard.css";

const incomeExpensesOptions: ApexOptions = {
    chart: { type: "bar" as const, stacked: true, height: 350, toolbar: { show: false } },
    xaxis: {
        categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        labels: { style: { colors: '#6B7280' } }
    },
    yaxis: {
        labels: { style: { colors: '#6B7280' } }
    },
    colors: ["#00E396", "#5145ff"],
    legend: { position: "bottom" as const, labels: { colors: '#9CA3AF' } },
    dataLabels: { enabled: false },
    grid: { borderColor: '#374151', strokeDashArray: 3 }
}

const options: ApexOptions = {
    chart: { height: 350, type: "area", toolbar: { show: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
        type: "datetime",
        categories: ["2018-09-19T00:00:00", "2018-09-19T01:00:00", "2018-09-19T02:00:00", "2018-09-19T03:00:00", "2018-09-19T04:00:00", "2018-09-19T05:00:00", "2018-09-19T06:00:00"],
        labels: { style: { colors: '#6B7280' } }
    },
    yaxis: {
        labels: { style: { colors: '#6B7280' } }
    },
    tooltip: { x: { format: "dd/MM/yy HH:mm" } },
    colors: ["#00E396", "#5145ff"],
    grid: { borderColor: '#374151', strokeDashArray: 3 }
}

const PIE_COLORS = ["#00E396", "#ff4560"];

type Period = "january" | "february" | "march" | "april" | "may" | "june" | "july" | "august" | "september" | "october" | "november" | "december";
type ChartSeries = { name: string; data: number[] }[];
type PieData = { name: string; value: number }[];
type BudgetCategory = { name: string; planned: number; actual: number };

const monthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december"
] as const;

const monthDisplayNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

const budgetSummary = {
    monthlyBudget: 8000,
    actualSpending: 6450,
    savingsGoal: 1500,
};

const budgetCategories: BudgetCategory[] = [
    { name: "Housing & Bills", planned: 2500, actual: 2400 },
    { name: "Food & Groceries", planned: 1200, actual: 1350 },
    { name: "Transportation", planned: 600, actual: 520 },
    { name: "Shopping", planned: 900, actual: 980 },
    { name: "Entertainment", planned: 500, actual: 430 },
    { name: "Other", planned: 1300, actual: 770 },
];

const simpleHash = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash);
};

const generateMonthlyData = (monthIndex: number): ChartSeries => {
    const monthName = monthNames[monthIndex];
    const baseIncome = 40 + (monthIndex * 3);
    const baseExpense = 20 + (monthIndex * 2);
    return [
        { 
            name: "Income", 
            data: Array.from({ length: 12 }, (_, i) => {
                const variation = (simpleHash(`${monthName}-${i}`) % 20) - 10;
                return Math.round(baseIncome + Math.sin(i * Math.PI / 6) * 15 + (i * 2) + variation);
            })
        },
        { 
            name: "Expenses", 
            data: Array.from({ length: 12 }, (_, i) => {
                const variation = (simpleHash(`${monthName}-exp-${i}`) % 15) - 7;
                return Math.round(baseExpense + Math.cos(i * Math.PI / 6) * 10 + (i * 1.5) + variation);
            })
        },
    ];
};

const generateDailyData = (monthIndex: number): ChartSeries => {
    const monthName = monthNames[monthIndex];
    const baseIncome = 30 + (monthIndex * 2);
    const baseExpense = 10 + (monthIndex * 1.5);
    
    return [
        { 
            name: "Income", 
            data: Array.from({ length: 7 }, (_, i) => {
                const variation = (simpleHash(`${monthName}-daily-${i}`) % 30) - 15;
                return Math.round(baseIncome + Math.sin(i * Math.PI / 3) * 20 + variation);
            })
        },
        { 
            name: "Expense", 
            data: Array.from({ length: 7 }, (_, i) => {
                const variation = (simpleHash(`${monthName}-daily-exp-${i}`) % 20) - 10;
                return Math.round(baseExpense + Math.cos(i * Math.PI / 3) * 15 + variation);
            })
        },
    ];
};

const generatePieData = (monthIndex: number): PieData => {
    const monthName = monthNames[monthIndex];
    const incomeBase = 3500 + (monthIndex * 200);
    const expenseBase = 2000 + (monthIndex * 150);
    
    const incomeVariation = (simpleHash(`${monthName}-pie-income`) % 500);
    const expenseVariation = (simpleHash(`${monthName}-pie-expense`) % 300);
    
    return [
        { name: "Income", value: Math.round(incomeBase + incomeVariation) },
        { name: "Expense", value: Math.round(expenseBase + expenseVariation) }
    ];
};

const mockMonthlyData: Record<Period, ChartSeries> = {
    january: generateMonthlyData(0),
    february: generateMonthlyData(1),
    march: generateMonthlyData(2),
    april: generateMonthlyData(3),
    may: generateMonthlyData(4),
    june: generateMonthlyData(5),
    july: generateMonthlyData(6),
    august: generateMonthlyData(7),
    september: generateMonthlyData(8),
    october: generateMonthlyData(9),
    november: generateMonthlyData(10),
    december: generateMonthlyData(11),
};

const mockDailyData: Record<Period, ChartSeries> = {
    january: generateDailyData(0),
    february: generateDailyData(1),
    march: generateDailyData(2),
    april: generateDailyData(3),
    may: generateDailyData(4),
    june: generateDailyData(5),
    july: generateDailyData(6),
    august: generateDailyData(7),
    september: generateDailyData(8),
    october: generateDailyData(9),
    november: generateDailyData(10),
    december: generateDailyData(11),
};

const mockPieData: Record<Period, PieData> = {
    january: generatePieData(0),
    february: generatePieData(1),
    march: generatePieData(2),
    april: generatePieData(3),
    may: generatePieData(4),
    june: generatePieData(5),
    july: generatePieData(6),
    august: generatePieData(7),
    september: generatePieData(8),
    october: generatePieData(9),
    november: generatePieData(10),
    december: generatePieData(11),
};

const stats = [
    { title: "Account Balance", value: "10,500,125", statusIcon: balance },
    { title: "Total Transfer", value: "1,745,432", statusIcon: transfer },
    { title: "Total Income", value: "5,223,432", statusIcon: accounts },
]

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded shadow-lg">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">{`${payload[0].name}`}</p>
                <p className="text-sm font-bold" style={{ color: payload[0].fill }}>
                    {`$${payload[0].value.toLocaleString()}`}
                </p>
            </div>
        );
    }
    return null;
};

const Dashboard: React.FC = () => {
    const { isSidebarOpen } = useSidebar();
    
    const getCurrentMonth = (): Period => {
        const currentMonthIndex = new Date().getMonth();
        return monthNames[currentMonthIndex];
    };
    
    const [selectedPeriod, setSelectedPeriod] = useState<Period>(getCurrentMonth());

    const {
        monthlySeries,
        dailySeries,
        pieData
    } = useMemo(() => ({
        monthlySeries: mockMonthlyData[selectedPeriod],
        dailySeries: mockDailyData[selectedPeriod],
        pieData: mockPieData[selectedPeriod],
    }), [selectedPeriod]);

    const totalPieValue = pieData.reduce((sum, item) => sum + item.value, 0);

    const totalPlannedBudget = useMemo(
        () => budgetCategories.reduce((sum, c) => sum + c.planned, 0),
        []
    );

    const totalActualSpending = useMemo(
        () => budgetCategories.reduce((sum, c) => sum + c.actual, 0),
        []
    );

    const ChartHeader = ({ title, subtitle }: { title: string, subtitle: string }) => {
        
        const handlePeriodChange = (e: ChangeEvent<HTMLSelectElement>) => {
            setSelectedPeriod(e.target.value as Period);
        };

        return (
            <header className="flex items-start justify-between p-5">
                <div>
                    <h2 className="text-md font-semibold text-gray-700 dark:text-white">{title}</h2>
                    <p className="text-gray-500 dark:text-gray-300 text-sm">{subtitle}</p>
                </div>
                <form className="relative w-[150px]">
                    <select
                        className="w-full px-3 py-2 pr-8 text-sm border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={selectedPeriod}
                        onChange={handlePeriodChange}
                    >
                        {monthNames.map((month, index) => (
                            <option key={month} value={month}>
                                {monthDisplayNames[index]}
                            </option>
                        ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                        <svg className="w-4 h-4 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 111.1 1.02l-4.25 4.65a.75.75 0 01-1.1 0l-4.25-4.65a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                        </svg>
                    </div>
                </form>
            </header>
        );
    };


    return (
        <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
            <Sidebar
                isOpen={isSidebarOpen}
                isCollapsed={!isSidebarOpen}
                className={`fixed top-0 left-0 h-full z-50 transition-transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                    } sm:static sm:translate-x-0 sm:w-[270px] sm:flex-shrink-0`} />

            <div
                className={`flex flex-col flex-1 transition-all duration-300 min-w-0 ml-0 w-full sm:ml-0 ${isSidebarOpen ? "lg:ml-[270px] lg:w-[calc(100%-270px)]" :
                    "lg:ml-[270px] lg:w-[calc(100%-85px)]"
                    }`}
            >
                <Navbar />

                <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
                    <div className="max-w-[1300px] mx-auto space-y-6 pb-8">

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {stats.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-4 bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl p-5 w-full"
                                >
                                    <div className="p-3 rounded-full bg-gray-100 dark:bg-gray-800">
                                        <img className="w-8 h-8" src={item.statusIcon} alt={item.title} />
                                    </div>
                                    <div className="flex flex-col">
                                        <h1 className="text-sm text-gray-500 dark:text-gray-400">{item.title}</h1>
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                            ${item.value}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl w-full">
                                <ChartHeader title="Monthly Analytics" subtitle="Income vs Expense" />
                                <div className="p-5 pt-0">
                                    <Chart options={incomeExpensesOptions} series={monthlySeries} type="bar" height={350} width="100%" />
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl w-full">
                                <ChartHeader title="Trend Analysis" subtitle="Daily Flow" />
                                <div className="p-5 pt-0">
                                    <Chart options={{ ...options, xaxis: { ...options.xaxis, type: "datetime" } }} series={dailySeries} type="area" height={350} width="100%" />
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl w-full h-full">
                                <ChartHeader title="Distribution" subtitle="Overall Ratio" />
                                <div className="p-5 pt-0 h-[365px] flex items-center justify-center relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={80}
                                                outerRadius={110}
                                                fill="#8884d8"
                                                paddingAngle={2}
                                                dataKey="value"
                                            >
                                                {pieData.map((_, index) => (
                                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} stroke="transparent" />
                                                ))}
                                            </Pie>
                                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                                            <Legend
                                                verticalAlign="bottom"
                                                height={36}
                                                iconType="circle"
                                                formatter={(value) => (
                                                    <span className="text-gray-700 dark:text-gray-300 font-medium">{value}</span>
                                                )}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>

                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[60%] text-center pointer-events-none">
                                        <p className="text-gray-500 dark:text-gray-400 text-sm">Total</p>
                                        <p className="text-2xl font-bold text-gray-900 dark:text-white">${(totalPieValue / 1000).toFixed(1)}K</p>
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl w-full lg:col-span-2">
                                <div className="flex items-start justify-between p-5 pb-3">
                                    <div>
                                        <h2 className="text-md font-semibold text-gray-700 dark:text-white">
                                            Budget Management
                                        </h2>
                                        <p className="text-gray-500 dark:text-gray-300 text-sm">
                                            Track how much of your monthly budget is already used.
                                        </p>
                                    </div>
                                </div>
                                <div className="px-5 pb-5 space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                        <div className="bg-gray-50 dark:bg-gray-900/60 rounded-lg p-4">
                                            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                Monthly Budget
                                            </p>
                                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                                                ${budgetSummary.monthlyBudget.toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 dark:bg-gray-900/60 rounded-lg p-4">
                                            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                Actual Spending
                                            </p>
                                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                                                ${totalActualSpending.toLocaleString()}
                                            </p>
                                        </div>
                                        <div className="bg-gray-50 dark:bg-gray-900/60 rounded-lg p-4">
                                            <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                                                Savings Goal
                                            </p>
                                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                                                ${budgetSummary.savingsGoal.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="text-sm text-gray-600 dark:text-gray-300">
                                                Overall budget usage
                                            </p>
                                            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                                                {Math.min(
                                                    100,
                                                    Math.round((totalActualSpending / totalPlannedBudget) * 100)
                                                )}
                                                %
                                            </p>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-800 budget-progress-bar">
                                            <div
                                                className="budget-progress-inner"
                                                style={{
                                                    width: `${Math.min(
                                                        100,
                                                        Math.round((totalActualSpending / totalPlannedBudget) * 100)
                                                    )}%`,
                                                }}
                                            />
                                        </div>
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            Planned: ${totalPlannedBudget.toLocaleString()} · Spent: $
                                            {totalActualSpending.toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl w-full">
                                <div className="p-5 pb-3">
                                    <h2 className="text-md font-semibold text-gray-700 dark:text-white">
                                        Category Breakdown
                                    </h2>
                                    <p className="text-gray-500 dark:text-gray-300 text-sm">
                                        See where your money goes this month.
                                    </p>
                                </div>
                                <div className="px-5 pb-5 space-y-3 max-h-[320px] overflow-y-auto">
                                    {budgetCategories.map((cat) => {
                                        const usedPercent = Math.min(
                                            130,
                                            Math.round((cat.actual / cat.planned) * 100)
                                        );
                                        const overBudget = cat.actual > cat.planned;
                                        return (
                                            <div key={cat.name} className="space-y-1">
                                                <div className="flex items-center justify-between">
                                                    <p className="text-sm text-gray-700 dark:text-gray-200">
                                                        {cat.name}
                                                    </p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                                        ${cat.actual.toLocaleString()} / $
                                                        {cat.planned.toLocaleString()}
                                                    </p>
                                                </div>
                                                <div className="w-full bg-gray-200 dark:bg-gray-800 budget-category-bar">
                                                    <div
                                                        className={
                                                            overBudget
                                                                ? "budget-category-inner-red"
                                                                : "budget-category-inner-green"
                                                        }
                                                        style={{ width: `${usedPercent}%` }}
                                                    />
                                                </div>
                                                <p
                                                    className={`text-xs ${
                                                        overBudget
                                                            ? "text-red-500"
                                                            : "text-emerald-500"
                                                    }`}
                                                >
                                                    {overBudget
                                                        ? `${usedPercent}% of budget · Over planned`
                                                        : `${usedPercent}% of budget`}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;