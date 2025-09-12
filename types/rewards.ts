export interface RewardCard {
    id: number;
    bank: string;
    cardName: string;
    category: string;   // 分類
    merchant: string;   // 通路
    rewardRate: number;
    rewardType: 'cash' | 'points' | 'miles';
    expiryDate: string;
    isExpiringSoon: boolean;
    description?: string;
}

export interface SearchFilters {
    bank: string;
    rewardType: string;
    minReward: number;
}

export interface SortOption {
    value: string;
    label: string;
}
