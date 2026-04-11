export default function PortfolioLoading() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header skeleton */}
        <div className="h-16 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Portfolio value skeleton */}
        <div className="h-32 bg-[#1a1a2e] rounded-xl animate-pulse mb-4" />
        {/* Holdings skeleton */}
        <div className="space-y-3">
          <div className="h-16 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-16 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-16 bg-[#1a1a2e] rounded-xl animate-pulse" />
          <div className="h-16 bg-[#1a1a2e] rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}
