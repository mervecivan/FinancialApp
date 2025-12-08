import React from "react";
import {
  BarChart,
  Bar,
  LineChart, 
  Line,      
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend, 
  ComposedChart, 
} from "recharts";


export interface ProfitLossChartProps {
    data: any[]; 
    dataKey: string; 
    bar1Key: string; 
    bar2Key: string; 
    lineKey: string;
    formatCurrency: (amount: number) => string; 
}


const ProfitLossChart: React.FC<ProfitLossChartProps> = ({ 
    data, 
    dataKey, 
    bar1Key, 
    bar2Key, 
    lineKey, 
    formatCurrency 
}) => {
    
    const formatYAxis = (tickItem: number) => {
      return formatCurrency(tickItem).replace(/[$,]/g, ""); 
    };

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            
            const profit = payload.find((p: any) => p.dataKey === bar1Key);
            const loss = payload.find((p: any) => p.dataKey === bar2Key);
            const net = payload.find((p: any) => p.dataKey === lineKey);
            
            return (
                <div className="bg-white dark:bg-gray-700 p-3 border border-gray-200 dark:border-gray-600 rounded shadow-lg text-sm">
                    <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
                    <p className="text-green-500 font-medium">
                        Profit: {formatCurrency(profit ? profit.value : 0)}
                    </p>
                    <p className="text-red-500 font-medium">
                        Loss: {formatCurrency(loss ? loss.value : 0)}
                    </p>
                    <p className={`mt-1 font-bold ${net && net.value >= 0 ? "text-blue-500" : "text-gray-400 dark:text-gray-400"}`}>
                        Net: {formatCurrency(net ? net.value : 0)}
                    </p>
                </div>
            );
        }
        return null;
    };


    const chartTitle = dataKey === 'month' ? 'Monthly Profit & Loss' : 'Daily Profit & Loss';

    return (
        <div className="bg-white dark:bg-gray-900 w-full rounded-lg p-0"> 
            
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart
                        data={data}
                        margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
                        barCategoryGap="15%"
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                        
                        <XAxis 
                            dataKey={dataKey} 
                            tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                            axisLine={false}
                            tickLine={false}
                        />
                        
                        <YAxis 
                            tickFormatter={formatYAxis} 
                            tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                            axisLine={false}
                            tickLine={false}
                        />
                        
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        
                        <Bar 
                            dataKey={bar1Key} 
                            stackId="a" 
                            name="Profit" 
                            fill="#10B981" 
                            radius={[4, 4, 0, 0]} 
                        />
                        
                        <Bar 
                            dataKey={bar2Key} 
                            stackId="a" 
                            name="Loss" 
                            fill="#EF4444" 
                            radius={[4, 4, 0, 0]} 
                        />

                        <Line 
                            type="monotone" 
                            dataKey={lineKey} 
                            name="Net" 
                            stroke="#3B82F6" 
                            strokeWidth={2} 
                            dot={{ stroke: '#3B82F6', strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                        
                        <ReferenceLine y={0} stroke="#6B7280" strokeDasharray="3 3" />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ProfitLossChart;