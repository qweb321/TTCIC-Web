"use client"

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsActive(prev => !prev);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-lg shadow-lg flex items-center gap-3">
      <div className={`w-3 h-3 rounded-full transition-all duration-500 ${isActive ? 'bg-green-500 animate-pulse' : 'bg-blue-500'}`}></div>
      <span className="text-sm font-medium text-gray-700">資料庫即時更新中</span>
    </div>
  );
}