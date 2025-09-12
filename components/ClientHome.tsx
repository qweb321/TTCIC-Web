"use client";

import ResultsSection from "@/components/ResultSection";
import SearchSection from "@/components/SearchSection";
import StatusBar from "@/components/statusBar";
import { RewardCard, SearchFilters } from "@/types/rewards";
import { useEffect, useMemo, useState } from "react";

interface HomeProps {
  initialRewards: RewardCard[];
}

export default function ClientHome({ initialRewards }: HomeProps) {
  const [rewards, setRewards] = useState<RewardCard[]>(initialRewards);
  const [filteredRewards, setFilteredRewards] =
    useState<RewardCard[]>(initialRewards);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filters, setFilters] = useState<SearchFilters>({
    bank: "",
    rewardType: "",
    minReward: 0,
  });
  const [sortBy, setSortBy] = useState<string>("reward_desc");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const searchAndFilter = useMemo(() => {
    const filtered = rewards.filter((item) => {
      const matchesSearch =
        !searchTerm ||
        item.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.cardName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBank = !filters.bank || item.bank === filters.bank;
      const matchesRewardType =
        !filters.rewardType ||
        getRewardTypeLabel(item.rewardType) === filters.rewardType;
      const matchesMinReward = item.rewardRate >= filters.minReward;

      return (
        matchesSearch && matchesBank && matchesRewardType && matchesMinReward
      );
    });

    // 排序
    switch (sortBy) {
      case "reward_desc":
        filtered.sort((a, b) => b.rewardRate - a.rewardRate);
        break;
      case "reward_asc":
        filtered.sort((a, b) => a.rewardRate - b.rewardRate);
        break;
      case "expiry_asc":
        filtered.sort(
          (a, b) =>
            new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
        );
        break;
      case "bank_asc":
        filtered.sort((a, b) => a.bank.localeCompare(b.bank, "zh-TW"));
        break;
    }

    return filtered;
  }, [rewards, searchTerm, filters, sortBy]);

  useEffect(() => {
    setFilteredRewards(searchAndFilter);
  }, [searchAndFilter]);

  const handleSearch = async (term: string, newFilters: SearchFilters) => {
    setIsLoading(true);
    setSearchTerm(term);
    setFilters(newFilters);

    // 模擬 API 調用
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  return (
    <>
      <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              💳 智能信用卡回饋查詢
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              輕鬆找到最適合的回饋方案，讓每一筆消費都更有價值
            </p>
          </header>

          <SearchSection
            onSearch={handleSearch}
            searchTerm={searchTerm}
            filters={filters}
          />

          <ResultsSection
            rewards={filteredRewards}
            isLoading={isLoading}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        <StatusBar />
      </main>
    </>
  );
}


function getRewardTypeLabel(type: RewardCard["rewardType"]): string {
  const typeMap = {
    cash: "現金回饋",
    points: "紅利點數",
    miles: "里程",
  };
  return typeMap[type];
}
