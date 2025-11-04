import React from 'react';
import { TrendingUp } from 'lucide-react';

interface TrendChartProps {
    data: number[];
}

const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
    // SVG dimensions
    const width = 300;
    const height = 150;
    const padding = 20;

    if (!data || data.length === 0) {
        return null;
    }

    const maxVal = Math.max(...data, 1); // Avoid division by zero
    const xStep = (width - 2 * padding) / (data.length - 1);
    
    const getY = (val: number) => {
        const yVal = height - padding - ((val / maxVal) * (height - 2 * padding));
        return isNaN(yVal) ? height - padding : yVal;
    };

    const pathD = data.map((point, i) => {
        const command = i === 0 ? 'M' : 'L';
        return `${command} ${padding + i * xStep},${getY(point)}`;
    }).join(' ');

    const styleId = 'chart-animation-style';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.innerHTML = `
        .chart-line {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
            animation: draw-line 2s ease-out forwards;
        }
        @keyframes draw-line {
            to {
                stroke-dashoffset: 0;
            }
        }`;
        document.head.appendChild(style);
    }
    
    return (
        <div className="bg-gray-800/50 rounded-lg p-6 border border-gray-700 h-full">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-cyan-300">
                <TrendingUp size={22} />
                Activité de Recherche (24h)
            </h2>
            <div className="w-full">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" aria-label="Graphique de tendance de recherche">
                    <title>Graphique de l'activité de recherche estimée sur les dernières 24 heures</title>
                    {/* Y-Axis labels */}
                    <text x={padding - 5} y={padding + 5} textAnchor="end" fontSize="10" fill="#9ca3af" className="font-sans">Haut</text>
                    <text x={padding - 5} y={height - padding} textAnchor="end" fontSize="10" fill="#9ca3af" className="font-sans">Bas</text>
                    
                    {/* Grid lines */}
                    <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#4b5563" strokeWidth="0.5" />
                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#4b5563" strokeWidth="1" />

                    {/* Chart line */}
                    <path d={pathD} fill="none" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="chart-line" />

                    {/* X-Axis labels */}
                    <text x={padding} y={height - padding + 15} textAnchor="start" fontSize="10" fill="#9ca3af" className="font-sans">-24h</text>
                    <text x={width - padding} y={height - padding + 15} textAnchor="end" fontSize="10" fill="#9ca3af" className="font-sans">Maintenant</text>
                </svg>
            </div>
             <p className="text-xs text-gray-500 mt-2 text-center">Estimation de l'intérêt relatif pour ce sujet.</p>
        </div>
    );
};

export default TrendChart;
