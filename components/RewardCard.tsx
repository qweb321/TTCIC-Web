import { RewardCard } from "@/types/rewards";

interface RewardCardProps {
  reward: RewardCard;
}

export default function RewardCardComponent({ reward }: RewardCardProps) {
    const getRewardTypeLabel = (type: RewardCard["rewardType"]): string => {
      const typeMap = {
        cash: "現金回饋",
        points: "紅利點數",
        miles: "里程",
      };
      return typeMap[type];
    };

     const handleViewDetails = () => {
       alert(
         `查看 ${reward.cardName} 的詳細回饋資訊\n\n這裡會顯示完整的回饋條件、使用限制、申請連結等詳細資訊。`
       );
     };

     return (
       <div className="bg-white rounded-2xl p-6 shadow-lg border-l-4 border-indigo-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
         <div className="flex justify-between items-start mb-4">
           <div className="text-lg font-bold text-gray-800">{reward.bank}</div>
           <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-lg font-bold">
             {reward.rewardRate}%
           </div>
         </div>

         <div className="text-xl font-bold mb-4 text-slate-800">
           {reward.cardName}
         </div>

         <div className="mb-6">
           <div className="inline-block bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-sm font-medium mr-2 mb-2">
             {reward.category}
           </div>
           <div className="text-gray-600 font-medium mt-2">
             {reward.merchant}
           </div>
           <div className="text-sm text-gray-500 mt-1">
             {getRewardTypeLabel(reward.rewardType)}
           </div>
         </div>

         <div className="flex justify-between items-center pt-4 border-t border-gray-100">
           <div
             className={`text-sm ${reward.isExpiringSoon ? "text-red-500 font-medium" : "text-gray-500"}`}
           >
             到期：{reward.expiryDate}
           </div>
           <button
             className="px-4 py-2 border border-indigo-500 text-indigo-500 rounded-full text-sm font-medium transition-all duration-300 hover:bg-indigo-500 hover:text-white"
             onClick={handleViewDetails}
           >
             查看詳情
           </button>
         </div>
       </div>
     );
}
