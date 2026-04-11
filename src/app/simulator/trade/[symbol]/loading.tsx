export default function TradeLoading() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header skeleton */}
        <div className="h-20 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Chart skeleton */}
        <div className="h-96 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Content skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-64 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-64 bg-[#1a1a2e] rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}
