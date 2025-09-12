export default function LoadingSpinner() {
  return (
    <div className="text-center py-16">
      <div className="w-12 h-12 border-4 border-gray-200 border-t-indigo-500 rounded-full animate-spin mx-auto mb-6"></div>
      <div className="text-gray-600 text-lg">正在搜尋最佳回饋方案...</div>
    </div>
  );
}
