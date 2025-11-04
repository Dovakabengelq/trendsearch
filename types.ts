export interface RealtimeTrend {
    query: string;
    reason: string;
    searchVolume: string;
    trendData: number[];
}

export interface Source {
    title: string;
    uri: string;
}
