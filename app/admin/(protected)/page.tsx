import { dashboardStats, revenueData, platformDistribution, recentOrders } from "@/lib/data/admin";

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function getStatusBadgeClass(status: string): string {
  const statusClasses: Record<string, string> = {
    selesai: "bg-green-500/20 text-green-300",
    diproses: "bg-blue-500/20 text-blue-300",
    menunggu: "bg-yellow-500/20 text-yellow-300",
    gagal: "bg-red-500/20 text-red-300",
  };
  return statusClasses[status] || "bg-gray-500/20 text-text";
}

function getPlatformColor(platform: string): string {
  const colors: Record<string, string> = {
    netflix: "text-red-500",
    disney: "text-blue-500",
    hbo: "text-purple-500",
  };
  return colors[platform] || "text-muted";
}

function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    selesai: "Selesai",
    diproses: "Diproses",
    menunggu: "Menunggu",
    gagal: "Gagal",
  };
  return labels[status] || status;
}

const maxRevenue = Math.max(...revenueData.map((d) => Math.max(d.netflix, d.disney, d.hbo)));
const chartHeight = 300;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Dashboard</h1>
        <p className="text-muted">Selamat datang kembali, Admin! Berikut ringkasan performa Anda.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat) => (
          <div key={stat.label} className="bg-surface rounded-xl p-6 border border-border hover:border-border transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-muted text-sm font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-text mt-2">{stat.value}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-sm font-semibold">+{stat.change}%</span>
              <span className="text-muted text-xs">vs. bulan lalu</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-surface rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-text mb-6">7-Day Revenue Trend</h3>
          <div style={{ height: chartHeight }} className="flex items-end justify-between gap-2 relative">
            {/* Y-axis labels */}
            <div className="absolute left-0 top-0 h-full w-12 flex flex-col justify-between text-xs text-muted pr-2 text-right">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>{(((5 - i) / 5) * Math.ceil(maxRevenue / 1000000) * 1000000) / 1000000}M</span>
              ))}
            </div>

            {/* Bars */}
            <div className="ml-12 flex-1 flex items-end justify-between gap-3">
              {revenueData.map((day) => (
                <div key={day.date} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col-reverse gap-1" style={{ height: chartHeight }}>
                    <div
                      className="bg-gradient-to-t from-red-600 to-red-500 rounded-t-md transition-all hover:from-red-500 hover:to-red-400 cursor-pointer"
                      style={{ height: (day.netflix / maxRevenue) * chartHeight, minHeight: 2 }}
                      title={`Netflix: ${formatCurrency(day.netflix)}`}
                    />
                    <div
                      className="bg-gradient-to-t from-blue-600 to-blue-500 transition-all hover:from-blue-500 hover:to-blue-400 cursor-pointer"
                      style={{ height: (day.disney / maxRevenue) * chartHeight, minHeight: 2 }}
                      title={`Disney: ${formatCurrency(day.disney)}`}
                    />
                    <div
                      className="bg-gradient-to-t from-purple-600 to-purple-500 rounded-b-md transition-all hover:from-purple-500 hover:to-purple-400 cursor-pointer"
                      style={{ height: (day.hbo / maxRevenue) * chartHeight, minHeight: 2 }}
                      title={`HBO: ${formatCurrency(day.hbo)}`}
                    />
                  </div>
                  <span className="text-xs text-muted text-center">{day.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-6 mt-6 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-muted">Netflix</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-muted">Disney+</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-sm text-muted">HBO Max</span>
            </div>
          </div>
        </div>

        {/* Platform Distribution Donut Chart */}
        <div className="bg-surface rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-text mb-6">Platform Distribution</h3>
          <div className="flex flex-col items-center gap-8">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 120 120" className="transform -rotate-90">
                {platformDistribution.map((item, idx) => {
                  const circumference = 2 * Math.PI * 45;
                  const offset = circumference * (1 - item.value / 100);
                  const startOffset = idx === 0 ? 0 : platformDistribution.slice(0, idx).reduce((a, b) => a + b.value, 0);
                  return (
                    <circle
                      key={item.name}
                      cx="60"
                      cy="60"
                      r="45"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="12"
                      strokeDasharray={circumference}
                      strokeDashoffset={offset}
                      style={{ transformOrigin: "60px 60px", transform: `rotate(${(startOffset / 100) * 360}deg)` }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-sm text-muted">Total</p>
                  <p className="text-2xl font-bold text-text">100%</p>
                </div>
              </div>
            </div>

            <div className="space-y-3 w-full">
              {platformDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-muted">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-text">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-surface rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Recent Orders</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted font-medium">Order ID</th>
                <th className="text-left py-3 px-4 text-muted font-medium">Customer</th>
                <th className="text-left py-3 px-4 text-muted font-medium">Platform</th>
                <th className="text-left py-3 px-4 text-muted font-medium">Package</th>
                <th className="text-left py-3 px-4 text-muted font-medium">Status</th>
                <th className="text-right py-3 px-4 text-muted font-medium">Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.slice(0, 8).map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-surface-2 transition-colors">
                  <td className="py-3 px-4 text-text font-medium">{order.id}</td>
                  <td className="py-3 px-4 text-text">{order.customer}</td>
                  <td className="py-3 px-4">
                    <span className={`font-semibold ${getPlatformColor(order.platform)}`}>
                      {order.platform.charAt(0).toUpperCase() + order.platform.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text">{order.package}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(order.status)}`}>{getStatusLabel(order.status)}</span>
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-text">{formatCurrency(order.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
