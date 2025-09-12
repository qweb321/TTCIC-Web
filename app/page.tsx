import ClientHome from "@/components/ClientHome";
import { RewardCard } from "@/types/rewards";

export default async function Home() {
  const res = await fetch(`${process.env.NEXT_URL}/api/cards`, {
    method: "GET",
    headers: {
      ContentType: "application/json",
    },
  });
  const data = await res.json();
  // const data: RewardCard[] = [
  //   {
  //     id: 1,
  //     bank: "中國信託",
  //     cardName: "LINE Pay 卡",
  //     category: "便利商店",
  //     merchant: "7-ELEVEN",
  //     rewardRate: 5,
  //     rewardType: "points",
  //     expiryDate: "2024-12-31",
  //     isExpiringSoon: false,
  //   },
  // ];

  return (
    <>
      <ClientHome initialRewards={data.data} />
    </>
  );
}
