import { RewardCard } from "@/types/rewards";
import LoadingSpinner from "./LoadingSpinner";
import RewardCardComponent from "./RewardCard";

interface ResultsSectionProps {
  rewards: RewardCard[];
  isLoading: boolean;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

export default function ResultsSection({ rewards, isLoading, sortBy, onSortChange}: ResultsSectionProps) {
    return (
      <section className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b-2 border-gray-100">
          <div className="text-lg text-gray-600 font-medium">
            找到 {rewards.length} 個回饋方案
          </div>
          <div className="flex items-center gap-3">
            <label className="font-medium text-gray-700">排序：</label>
            <select
              className="px-4 py-2 border border-gray-300 rounded-full bg-white outline-none text-sm min-w-fit"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="reward_desc">回饋由高到低</option>
              <option value="reward_asc">回饋由低到高</option>
              <option value="expiry_asc">即將到期</option>
              <option value="bank_asc">銀行名稱</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.length === 0 ? (
              <div className="col-span-full text-center py-12 text-gray-500 text-lg">
                暫無符合條件的回饋方案
              </div>
            ) : (
              rewards.map((reward) => (
                <RewardCardComponent key={reward.id} reward={reward} />
              ))
            )}
          </div>
        )}
      </section>
    );
}
