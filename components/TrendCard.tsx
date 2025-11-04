import React from 'react';
import { RealtimeTrend } from '../types';
import TrendChart from './TrendChart';
import { BarChart3, Info } from 'lucide-react';

interface TrendCardProps {
    trend: RealtimeTrend;
    index: number;
}

const TrendCard: React.FC<TrendCardProps> = ({ trend, index }) => {
    return (
        <div 
            className="bg-gray-800/50 rounded-lg p-6 border border-gray-700 flex flex-col gap-4 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms`, opacity: 0 }}
        >
            <div>
                <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 break-words">
                    {trend.query}
                </h2>
                <p className="text-sm text-gray-400 mt-2 flex items-start gap-2">
                    <Info size={16} className="text-cyan-400 mt-0.5 flex-shrink-0"/>
                    <span>{trend.reason}</span>
                </p>
                <div className="mt-3 text-cyan-300 text-md font-semibold flex items-center gap-2 animate-pulse-live">
                   <BarChart3 size={18} />
                   <span>{trend.searchVolume}</span>
                </div>
            </div>
            <div className="flex-grow flex flex-col justify-end mt-2">
                <TrendChart data={trend.trendData} />
            </div>
        </div>
    );
};

export default TrendCard;