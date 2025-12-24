import React, { useState, useMemo } from "react";
import { Navbar, Sidebar } from ".";
import { useSidebar } from "../context/SidebarContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  RefreshCw, 
  X, 
  Key, 
  Plus,
  Search,
  ExternalLink,
  ChevronLeft,
  Settings,
  Globe,
  Clock,
  Layout
} from "lucide-react";
import Chart from "react-apexcharts";
import { gateioLogo, interactiveBrokersLogo } from "../assets";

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
  totalBalanceUSD: number;
}

const apiProviders = [
  {
    name: "Binance",
    status: "Active",
    description: "Full spot & futures market access with real-time balance syncing.",
    logo: "https://cryptologos.cc/logos/binance-coin-bnb-logo.png",
    accent: "from-yellow-400/70 via-amber-300/60 to-yellow-500/60",
    lastSync: "2 mins ago",
    endpoints: 12,
  },
  {
    name: "Gate.io",
    status: "Active",
    description: "Access to thousands of altcoins and liquidity pools.",
    logo: gateioLogo,
    accent: "from-red-400/60 via-pink-400/50 to-orange-400/60",
    lastSync: "15 mins ago",
    endpoints: 8,
  },
  {
    name: "Interactive Brokers",
    status: "Pause",
    description: "Professional equity trading and portfolio management.",
    logo: interactiveBrokersLogo,
    accent: "from-blue-500/60 via-sky-400/50 to-slate-500/60",
    lastSync: "Never",
    endpoints: 4,
  },
];

const getBinanceData = (): ExchangeData[] => {
  const basePrice = 45000 + Math.random() * 5000;
  return [
    { name: "Bitcoin", symbol: "BTC/USDT", price: basePrice, change24h: 2.4, volume24h: 2500000000, high24h: 48000, low24h: 44000, status: "online", lastUpdate: new Date() },
    { name: "Ethereum", symbol: "ETH/USDT", price: 2800, change24h: -1.2, volume24h: 1200000000, high24h: 3100, low24h: 2700, status: "online", lastUpdate: new Date() },
  ];
};

const getGateIOData = (): ExchangeData[] => {
  const basePrice = 44800 + Math.random() * 4000;
  return [
    { name: "Bitcoin", symbol: "BTC/USDT", price: basePrice, change24h: 1.8, volume24h: 1800000000, high24h: 47500, low24h: 44200, status: "online", lastUpdate: new Date() },
  ];
};

const getIBData = (): ExchangeData[] => [
  { name: "Apple Inc.", symbol: "AAPL", price: 175.50, change24h: 0.45, volume24h: 45000000, high24h: 180, low24h: 173, status: "online", lastUpdate: new Date() },
];

const generateHistoricalData = (basePrice: number) => Array.from({ length: 24 }, () => basePrice * (0.95 + Math.random() * 0.1));

const ExchangeTracker: React.FC = () => {
  const { isSidebarOpen, isMobile } = useSidebar();
  const [activeTab, setActiveTab] = useState("binance");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<typeof apiProviders[0] | null>(null);

  const [exchanges, setExchanges] = useState<ExchangeInfo[]>([
    { id: "binance", name: "Binance", logo: "🔷", website: "https://www.binance.com", data: getBinanceData(), historicalData: generateHistoricalData(45000), totalBalanceUSD: 125000.5 },
    { id: "gateio", name: "Gate.io", logo: "🔶", website: "https://www.gate.io", data: getGateIOData(), historicalData: generateHistoricalData(44800), totalBalanceUSD: 98000.25 },
    { id: "ib", name: "Interactive Brokers", logo: "📊", website: "https://www.interactivebrokers.com", data: getIBData(), historicalData: generateHistoricalData(175), totalBalanceUSD: 60500.9 },
  ]);

  const filteredProviders = useMemo(() => {
    return apiProviders.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const refreshData = async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsRefreshing(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsApiModalOpen(false);
  };

  const currentExchange = exchanges.find((ex) => ex.id === activeTab);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900 font-sans">
      <Sidebar isOpen={isSidebarOpen} isCollapsed={!isSidebarOpen} />
      
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isMobile ? "w-full ml-0" : isSidebarOpen ? "ml-[270px] w-[calc(100%-270px)]" : "ml-[85px] w-[calc(100%-85px)]"}`}>
        <Navbar />
        
        <main className="flex-1 p-4 sm:p-6 overflow-y-auto">
          <div className="max-w-[1300px] mx-auto space-y-8">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {exchanges.map((exchange) => (
                <div key={exchange.id} className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
                  <div className="text-3xl bg-gray-50 dark:bg-gray-700 p-3 rounded-xl">{exchange.logo}</div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-tight">{exchange.name} Portfolio</p>
                    <p className="text-xl font-bold dark:text-white">${exchange.totalBalanceUSD.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-3xl border dark:border-gray-700 shadow-sm overflow-hidden">
              <div className="p-6 border-b dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
                {!selectedProvider ? (
                  <>
                    <div>
                      <h3 className="text-xl font-bold dark:text-white">API Management</h3>
                      <p className="text-sm text-gray-500">Manage and monitor your connections</p>
                    </div>
                    <div className="relative w-full md:w-72">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Search provider..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border dark:border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-green-500 transition dark:text-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </>
                ) : (
                  <button 
                    onClick={() => setSelectedProvider(null)}
                    className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors font-bold"
                  >
                    <ChevronLeft size={20} /> Back to API List
                  </button>
                )}
              </div>

              <div className="p-6">
                {!selectedProvider ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProviders.map((provider) => (
                      <div key={provider.name} className="group relative bg-gray-50 dark:bg-gray-900/50 rounded-2xl p-6 border dark:border-gray-700 hover:border-green-500/50 transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <img src={provider.logo} className="w-12 h-12 rounded-xl bg-white p-2 shadow-sm" alt="" />
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${provider.status === "Active" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"}`}>
                            {provider.status}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold dark:text-white mb-2">{provider.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-2">{provider.description}</p>
                        <button 
                          onClick={() => setSelectedProvider(provider)}
                          className="w-full py-2.5 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-xl text-sm font-bold dark:text-white hover:bg-green-500 hover:text-white hover:border-green-500 transition-all"
                        >
                          View Details
                        </button>
                      </div>
                    ))}
                    <div 
                      onClick={() => setIsApiModalOpen(true)}
                      className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center p-6 cursor-pointer hover:bg-green-500/5 hover:border-green-500/30 transition-all group"
                    >
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-2 group-hover:bg-green-500 group-hover:text-white transition-colors">
                        <Plus size={20} />
                      </div>
                      <span className="text-sm font-bold text-gray-500 group-hover:text-green-500">Connect New API</span>
                    </div>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-6 p-6 bg-gradient-to-br from-green-500/5 to-transparent rounded-3xl border border-green-500/10">
                          <img src={selectedProvider.logo} className="w-20 h-20 bg-white p-3 rounded-2xl shadow-lg" alt="" />
                          <div>
                            <h2 className="text-3xl font-black dark:text-white">{selectedProvider.name}</h2>
                            <div className="flex gap-4 mt-2">
                              <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500"><Clock size={14}/> Last Sync: {selectedProvider.lastSync}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { label: "Active Endpoints", value: selectedProvider.endpoints, icon: <Globe size={18}/> },
                            { label: "Stability Score", value: "99.9%", icon: <Activity size={18}/> }
                          ].map((stat, i) => (
                            <div key={i} className="bg-gray-50 dark:bg-gray-900/50 p-4 rounded-2xl border dark:border-gray-700">
                              <div className="text-green-500 mb-2">{stat.icon}</div>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{stat.label}</p>
                              <p className="text-xl font-bold dark:text-white">{stat.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="p-6 bg-white dark:bg-gray-800 rounded-3xl border dark:border-gray-700 shadow-sm">
                          <h4 className="font-bold dark:text-white mb-6">Quick Actions</h4>
                          <div className="space-y-3">
                            <button className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                              <Settings size={18} /> API Configuration
                            </button>
                            <button className="w-full py-3 border dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl font-bold dark:text-white flex items-center justify-center gap-2 transition-colors">
                              <RefreshCw size={18} /> Test Connection
                            </button>
                            <button className="w-full py-3 text-red-500 hover:bg-red-500/5 rounded-xl font-bold transition-colors">
                              Disconnect API
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-3">
                  <Activity className="text-green-500" size={28} /> Market Stats
                </h2>
                <button onClick={refreshData} disabled={isRefreshing} className="flex items-center gap-2 px-6 py-2 bg-green-500 text-white rounded-xl font-bold shadow-lg shadow-green-500/20 active:scale-95 transition-all">
                  <RefreshCw className={isRefreshing ? "animate-spin" : ""} size={18} /> Update Prices
                </button>
              </div>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 dark:bg-gray-800 p-1 rounded-2xl h-12">
                  <TabsTrigger value="binance" className="rounded-xl font-bold">Binance</TabsTrigger>
                  <TabsTrigger value="gateio" className="rounded-xl font-bold">Gate.io</TabsTrigger>
                  <TabsTrigger value="ib" className="rounded-xl font-bold">IBKR</TabsTrigger>
                </TabsList>
                {currentExchange && (
                  <TabsContent value={activeTab} className="mt-6">
                    <ExchangeContent exchange={currentExchange} />
                  </TabsContent>
                )}
              </Tabs>
            </div>
          </div>
        </main>
      </div>

      {isApiModalOpen && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-4">
          <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-8 py-6 border-b dark:border-gray-800 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-xl text-green-500">
                  <Key size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold dark:text-white">New API Connection</h3>
                  <p className="text-xs text-gray-500">Configure your exchange integration</p>
                </div>
              </div>
              <button 
                onClick={() => setIsApiModalOpen(false)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Globe size={16} /> Select Exchange
                </label>
                <select className="w-full bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all dark:text-white font-medium">
                  <option value="binance">Binance Exchange</option>
                  <option value="gateio">Gate.io Exchange</option>
                  <option value="ib">Interactive Brokers</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Layout size={16} /> Connection Label
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. My Primary Wallet"
                  className="w-full bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all dark:text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Key size={16} /> API Key
                </label>
                <input 
                  type="text" 
                  placeholder="Enter your API key"
                  className="w-full bg-gray-50 dark:bg-gray-800 border dark:border-gray-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500 transition-all dark:text-white font-mono"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsApiModalOpen(false)}
                  className="flex-1 py-4 border dark:border-gray-700 rounded-2xl font-bold dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-500/20 active:scale-95 transition-all"
                >
                  Save Connection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const ExchangeContent: React.FC<{ exchange: ExchangeInfo }> = ({ exchange }) => {
  const chartOptions = {
    chart: { type: "line" as const, toolbar: { show: false } },
    stroke: { curve: "smooth" as const, width: 3 },
    colors: ["#22c55e"],
    xaxis: { labels: { show: false }, axisBorder: { show: false } },
    yaxis: { labels: { style: { colors: '#9ca3af' } } },
    grid: { borderColor: 'rgba(156, 163, 175, 0.1)' },
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border dark:border-gray-700">
        <h3 className="text-lg font-bold mb-4 dark:text-white tracking-tight">Price Performance (24h)</h3>
        <Chart options={chartOptions} series={[{ name: "Price", data: exchange.historicalData }]} type="line" height={280} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exchange.data.map((item, idx) => (
          <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 hover:shadow-lg transition-all group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-bold dark:text-white group-hover:text-green-500 transition-colors">{item.name}</h4>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{item.symbol}</p>
              </div>
              <span className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-black ${item.change24h >= 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {item.change24h >= 0 ? <TrendingUp size={12}/> : <TrendingDown size={12}/>}
                {Math.abs(item.change24h)}%
              </span>
            </div>
            <p className="text-3xl font-black dark:text-white">${item.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExchangeTracker;