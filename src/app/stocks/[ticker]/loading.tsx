export default function StockLoading() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header skeleton */}
        <div className="h-20 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Chart skeleton */}
        <div className="h-80 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Stats skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <div className="h-24 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-24 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-24 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-24 bg-[#1a1a2e] rounded-xl animate-pulse" />
        </div>
        {/* Content skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 h-64 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-64 bg-[#1a1a2e] rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}
