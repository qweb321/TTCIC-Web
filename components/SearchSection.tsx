"use client"

import { SearchFilters } from "@/types/rewards";
import { useState } from "react";

interface SearchSectionProps {
  onSearch: (term: string, filters: SearchFilters) => void;
  searchTerm: string;
  filters: SearchFilters;
}

export default function SearchSection({onSearch, searchTerm, filters}: SearchSectionProps) {
    const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
    const [localFilters, setLocalFilters] = useState(filters);

    const handleSearch = () => {
      onSearch(localSearchTerm, localFilters);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
        handleSearch();
        }
    };

    const handleFilterChange = (
      key: keyof SearchFilters,
      value: string | number
    ) => {
      const newFilters = { ...localFilters, [key]: value };
      setLocalFilters(newFilters);
      onSearch(localSearchTerm, newFilters);
    };

    return (
    <section className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8 mb-8 shadow-2xl">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-full text-base outline-none transition-all duration-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          placeholder="輸入店家名稱或消費類別（如：7-11、餐廳、加油站）"
          value={localSearchTerm}
          onChange={(e) => setLocalSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button 
          className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none rounded-full text-base font-medium cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:translate-y-0 min-w-fit"
          onClick={handleSearch}
        >
          🔍 搜尋回饋
        </button>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center">
        <div className="flex items-center gap-2">
          <label className="font-medium text-gray-700 min-w-fit">銀行：</label>
          <select 
            className="px-4 py-2 border border-gray-300 rounded-full bg-white outline-none text-sm min-w-32"
            value={localFilters.bank}
            onChange={(e) => handleFilterChange('bank', e.target.value)}
          >
            <option value="">全部銀行</option>
            <option value="中國信託">中國信託</option>
            <option value="台新銀行">台新銀行</option>
            <option value="國泰世華">國泰世華</option>
            <option value="富邦銀行">富邦銀行</option>
            <option value="玉山銀行">玉山銀行</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="font-medium text-gray-700 min-w-fit">回饋類型：</label>
          <select 
            className="px-4 py-2 border border-gray-300 rounded-full bg-white outline-none text-sm min-w-32"
            value={localFilters.rewardType}
            onChange={(e) => handleFilterChange('rewardType', e.target.value)}
          >
            <option value="">全部類型</option>
            <option value="現金回饋">現金回饋</option>
            <option value="紅利點數">紅利點數</option>
            <option value="里程">里程</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="font-medium text-gray-700 min-w-fit">最低回饋：</label>
          <select 
            className="px-4 py-2 border border-gray-300 rounded-full bg-white outline-none text-sm min-w-32"
            value={localFilters.minReward}
            onChange={(e) => handleFilterChange('minReward', parseInt(e.target.value) || 0)}
          >
            <option value="0">不限</option>
            <option value="1">1% 以上</option>
            <option value="2">2% 以上</option>
            <option value="3">3% 以上</option>
            <option value="5">5% 以上</option>
          </select>
        </div>
      </div>
    </section>
  );
}

