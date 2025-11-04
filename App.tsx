import React, { useState, useEffect } from 'react';
import { RealtimeTrend, Source } from './types';
import { getRealtimeTrends } from './services/geminiService';
import Notification from './components/Notification';
import TrendCard from './components/TrendCard';
import { Loader, TrendingUp, Link as LinkIcon } from 'lucide-react';

// Keyframes for animations
const style = document.createElement('style');
style.innerHTML = `
@keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
}
@keyframes pulse-live {
    0%, 100% {
        transform: scale(1);
        text-shadow: 0 0 4px rgba(34, 211, 238, 0.3);
    }
    50% {
        transform: scale(1.05);
        text-shadow: 0 0 12px rgba(34, 211, 238, 0.6);
    }
}
.animate-pulse-live {
    animation: pulse-live 2.5s infinite ease-in-out;
}
`;
document.head.appendChild(style);


const REFRESH_INTERVAL_MS = 60000; // 1 minute

const App: React.FC = () => {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [trends, setTrends] = useState<RealtimeTrend[]>([]);
    const [sources, setSources] = useState<Source[]>([]);
    const [timeToNextUpdate, setTimeToNextUpdate] = useState(REFRESH_INTERVAL_MS);

    useEffect(() => {
        const fetchTrends = async () => {
            if (trends.length === 0) setIsLoading(true);
            setError(null);
            try {
                const { trends: trendData, sources: sourceData } = await getRealtimeTrends();
                setTrends(trendData);
                setSources(sourceData);
            } catch (err) {
                console.error(err);
                setError("Impossible de charger les tendances. Veuillez réessayer plus tard.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchTrends();
        const intervalId = setInterval(fetchTrends, REFRESH_INTERVAL_MS);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeToNextUpdate(prevTime => {
                if (prevTime <= 1000) {
                    return REFRESH_INTERVAL_MS;
                }
                return prevTime - 1000;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);


    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <Notification message={error} />
            <div className="container mx-auto p-4 md:p-8 flex flex-col items-center">
                <header className="text-center w-full max-w-4xl lg:max-w-6xl mb-8">
                    <div className="flex justify-center items-center gap-4 mb-2">
                        <TrendingUp size={36} className="text-cyan-400" />
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                           Tendances en Temps Réel
                        </h1>
                    </div>
                    <p className="text-gray-400 text-lg mb-3">
                        Sujets vérifiés par une analyse en direct des recherches Google.
                    </p>
                    <div className="w-full max-w-md mx-auto">
                         <p className="text-sm text-gray-500 mb-1">
                            Mise à jour dans {Math.round(timeToNextUpdate / 1000)}s...
                        </p>
                        <div className="w-full bg-gray-700 rounded-full h-1">
                            <div
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-1 rounded-full"
                                style={{
                                    width: `${100 - (timeToNextUpdate / REFRESH_INTERVAL_MS) * 100}%`,
                                    transition: timeToNextUpdate > 1000 ? 'width 1s linear' : 'none'
                                }}
                            ></div>
                        </div>
                    </div>
                </header>

                <main className="w-full max-w-7xl">
                    {isLoading && trends.length === 0 ? (
                         <div className="flex flex-col justify-center items-center h-64 text-gray-400">
                            <Loader size={48} className="text-cyan-400 animate-spin" />
                            <p className="ml-4 text-lg mt-4">Consultation des données de recherche en direct...</p>
                        </div>
                    ) : (
                         <>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {trends.map((trend, index) => (
                                    <TrendCard key={trend.query} trend={trend} index={index} />
                                ))}
                            </div>
                            {sources.length > 0 && (
                                <div className="mt-12 w-full max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: `${trends.length * 100}ms`, opacity: 0 }}>
                                    <h3 className="text-xl font-semibold text-gray-300 mb-4 flex items-center gap-2">
                                        <LinkIcon size={20} className="text-cyan-400" />
                                        Sources des Données
                                    </h3>
                                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                                            {sources.map((source, index) => (
                                                <li key={index} className="truncate">
                                                    <a
                                                        href={source.uri}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-sm text-cyan-400 hover:text-cyan-300 hover:underline transition-colors"
                                                        title={source.title}
                                                    >
                                                        {source.title || new URL(source.uri).hostname}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                         </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;