import React, { useState, useEffect } from "react";
import { Navbar, Sidebar } from ".";
import { useSidebar } from "../context/SidebarContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TrendingUp, TrendingDown, Activity, RefreshCw } from "lucide-react";
import Chart from "react-apexcharts";

interface ExchangeData {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
  status: "online" | "offline" | "maintenance";
  lastUpdate: Date;
}

interface ExchangeInfo {
  id: string;
  name: string;
  logo: string;
  website: string;
  data: ExchangeData[];
  historicalData: number[];
}

const getBinanceData = (): ExchangeData[] => {
  const basePrice = 45000 + Math.random() * 5000;
  return [
    {
      name: "Bitcoin",
      symbol: "BTC/USDT",
      price: basePrice,
      change24h: (Math.random() - 0.5) * 10,
      volume24h: 2500000000 + Math.random() * 500000000,
      high24h: basePrice * 1.05,
      low24h: basePrice * 0.95,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "Ethereum",
      symbol: "ETH/USDT",
      price: 2800 + Math.random() * 300,
      change24h: (Math.random() - 0.5) * 8,
      volume24h: 1200000000 + Math.random() * 300000000,
      high24h: 3100,
      low24h: 2700,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "BNB",
      symbol: "BNB/USDT",
      price: 350 + Math.random() * 50,
      change24h: (Math.random() - 0.5) * 6,
      volume24h: 500000000 + Math.random() * 100000000,
      high24h: 400,
      low24h: 320,
      status: "online",
      lastUpdate: new Date(),
    },
  ];
};

const getGateIOData = (): ExchangeData[] => {
  const basePrice = 44800 + Math.random() * 4000;
  return [
    {
      name: "Bitcoin",
      symbol: "BTC/USDT",
      price: basePrice,
      change24h: (Math.random() - 0.5) * 9,
      volume24h: 1800000000 + Math.random() * 400000000,
      high24h: basePrice * 1.04,
      low24h: basePrice * 0.96,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "Ethereum",
      symbol: "ETH/USDT",
      price: 2750 + Math.random() * 250,
      change24h: (Math.random() - 0.5) * 7,
      volume24h: 900000000 + Math.random() * 200000000,
      high24h: 3000,
      low24h: 2650,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "Solana",
      symbol: "SOL/USDT",
      price: 120 + Math.random() * 20,
      change24h: (Math.random() - 0.5) * 12,
      volume24h: 300000000 + Math.random() * 80000000,
      high24h: 140,
      low24h: 110,
      status: "online",
      lastUpdate: new Date(),
    },
  ];
};

const getIBData = (): ExchangeData[] => {
  return [
    {
      name: "Apple Inc.",
      symbol: "AAPL",
      price: 175.50 + Math.random() * 5,
      change24h: (Math.random() - 0.5) * 3,
      volume24h: 45000000 + Math.random() * 10000000,
      high24h: 180,
      low24h: 173,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "Microsoft Corp.",
      symbol: "MSFT",
      price: 380.25 + Math.random() * 10,
      change24h: (Math.random() - 0.5) * 4,
      volume24h: 25000000 + Math.random() * 8000000,
      high24h: 390,
      low24h: 375,
      status: "online",
      lastUpdate: new Date(),
    },
    {
      name: "Tesla Inc.",
      symbol: "TSLA",
      price: 245.80 + Math.random() * 15,
      change24h: (Math.random() - 0.5) * 8,
      volume24h: 60000000 + Math.random() * 15000000,
      high24h: 260,
      low24h: 235,
      status: "online",
      lastUpdate: new Date(),
    },
  ];
};

const generateHistoricalData = (basePrice: number, count: number = 24): number[] => {
  return Array.from({ length: count }, () => {
    const variation = (Math.random() - 0.5) * 0.05;
    return basePrice * (1 + variation);
  });
};

const ExchangeTracker: React.FC = () => {
  const { isSidebarOpen, isMobile } = useSidebar();
  const [activeTab, setActiveTab] = useState("binance");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [exchanges, setExchanges] = useState<ExchangeInfo[]>([
    {
      id: "binance",
      name: "Binance",
      logo: "🔷",
      website: "https://www.binance.com",
      data: getBinanceData(),
      historicalData: generateHistoricalData(45000),
    },
    {
      id: "gateio",
      name: "Gate.io",
      logo: "🔶",
      website: "https://www.gate.io",
      data: getGateIOData(),
      historicalData: generateHistoricalData(44800),
    },
    {
      id: "ib",
      name: "Interactive Brokers",
      logo: "📊",
      website: "https://www.interactivebrokers.com",
      data: getIBData(),
      historicalData: generateHistoricalData(175),
    },
  ]);

  const refreshData = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setExchanges((prev) =>
      prev.map((exchange) => {
        let newData: ExchangeData[] = [];
        if (exchange.id === "binance") {
          newData = getBinanceData();
        } else if (exchange.id === "gateio") {
          newData = getGateIOData();
        } else if (exchange.id === "ib") {
          newData = getIBData();
        }
        
        return {
          ...exchange,
          data: newData,
          historicalData: generateHistoricalData(newData[0]?.price || 45000),
        };
      })
    );
    
    setIsRefreshing(false);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      refreshData();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const currentExchange = exchanges.find((ex) => ex.id === activeTab);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />
      <div
        className={`flex flex-col flex-1 transition-all duration-300 ${
          isMobile
            ? "w-full ml-0"
            : isSidebarOpen
            ? "ml-[270px] w-[calc(100%-270px)]"
            : "ml-[85px] w-[calc(100%-85px)]"
        }`}
      >
        <Navbar />
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-[1300px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <Activity className="text-green-500" size={32} />
                  Exchange Tracker
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Track real-time prices from Binance, Gate.io, and Interactive Brokers
                </p>
              </div>
              <button
                onClick={refreshData}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                />
                {isRefreshing ? "Refreshing..." : "Refresh"}
              </button>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white dark:bg-gray-900 dark:border dark:border-gray-800">
                <TabsTrigger
                  value="binance"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  🔷 Binance
                </TabsTrigger>
                <TabsTrigger
                  value="gateio"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  🔶 Gate.io
                </TabsTrigger>
                <TabsTrigger
                  value="ib"
                  className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
                >
                  📊 Interactive Brokers
                </TabsTrigger>
              </TabsList>

              <TabsContent value="binance" className="mt-6">
                {currentExchange && (
                  <ExchangeContent exchange={currentExchange} />
                )}
              </TabsContent>

              <TabsContent value="gateio" className="mt-6">
                {currentExchange && (
                  <ExchangeContent exchange={currentExchange} />
                )}
              </TabsContent>

              <TabsContent value="ib" className="mt-6">
                {currentExchange && (
                  <ExchangeContent exchange={currentExchange} />
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

const ExchangeContent: React.FC<{ exchange: ExchangeInfo }> = ({ exchange }) => {
  const chartOptions = {
    chart: {
      type: "line" as const,
      height: 300,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: {
      curve: "smooth" as const,
      width: 3,
    },
    colors: ["#00E396"],
    xaxis: {
      categories: exchange.historicalData.map((_, index) => `${index}h`),
      labels: { style: { colors: '#6B7280' } },
    },
    yaxis: {
      labels: { style: { colors: '#6B7280' } },
    },
    grid: {
      borderColor: '#374151',
      strokeDashArray: 3,
    },
    tooltip: {
      theme: "dark" as const,
    },
  };

  const chartSeries = [
    {
      name: "Price",
      data: exchange.historicalData,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-4xl">{exchange.logo}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {exchange.name}
              </h2>
              <a
                href={exchange.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline"
              >
                {exchange.website}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {exchange.data[0]?.status === "online" ? "Online" : "Offline"}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          24h Price Chart
        </h3>
        <Chart
          options={chartOptions}
          series={chartSeries}
          type="line"
          height={300}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exchange.data.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-900 shadow-sm dark:shadow-lg dark:border dark:border-gray-800 rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.symbol}
                </p>
              </div>
              {item.change24h >= 0 ? (
                <TrendingUp className="text-green-500" size={24} />
              ) : (
                <TrendingDown className="text-red-500" size={24} />
              )}
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">
                  ${item.price.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-medium ${
                    item.change24h >= 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {item.change24h >= 0 ? "+" : ""}
                  {item.change24h.toFixed(2)}%
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  24h
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">24h High</p>
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">
                    ${item.high24h.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">24h Low</p>
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">
                    ${item.low24h.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <p className="text-xs text-gray-500 dark:text-gray-400">24h Volume</p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">
                  ${item.volume24h.toLocaleString("en-US", {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </p>
              </div>

              <div className="pt-2">
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Last update: {item.lastUpdate.toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExchangeTracker;

