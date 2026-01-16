import { useState } from "react";
import { useDashboardMetrics } from "@/hooks/use-dashboard";
import { LayoutShell } from "@/components/layout-shell";
import { StatsCard } from "@/components/stats-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { Banknote, CreditCard, Users, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const MONTHS = [
  { value: "0", label: "January" },
  { value: "1", label: "February" },
  { value: "2", label: "March" },
  { value: "3", label: "April" },
  { value: "4", label: "May" },
  { value: "5", label: "June" },
  { value: "6", label: "July" },
  { value: "7", label: "August" },
  { value: "8", label: "September" },
  { value: "9", label: "October" },
  { value: "10", label: "November" },
  { value: "11", label: "December" },
];

const YEARS = ["2022", "2023", "2024", "2025", "2026"];

const PRIMARY = "#6C63FF";

export default function DashboardPage() {
  const [month, setMonth] = useState<string>(new Date().getMonth().toString());
  const [year, setYear] = useState<string>(new Date().getFullYear().toString());

  const { data: metrics, isLoading, error } = useDashboardMetrics(month, year);

  const formatINR = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const chartData = [
    { name: "Week 1", revenue: metrics ? Math.round((metrics.adRevenueMonth + metrics.subscriptionRevenueMonth) * 0.22) : 0 },
    { name: "Week 2", revenue: metrics ? Math.round((metrics.adRevenueMonth + metrics.subscriptionRevenueMonth) * 0.24) : 0 },
    { name: "Week 3", revenue: metrics ? Math.round((metrics.adRevenueMonth + metrics.subscriptionRevenueMonth) * 0.28) : 0 },
    { name: "Week 4", revenue: metrics ? Math.round((metrics.adRevenueMonth + metrics.subscriptionRevenueMonth) * 0.26) : 0 },
  ];

  return (
    <LayoutShell>
      {/* Main wrapper with responsive spacing and background */}
      <div>
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">Dashboard</h1>
              <p className="text-lg text-gray-600 mt-1.5">
                Platform performance overview 
              </p>
            </div>

            <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-1.5 rounded-2xl border border-gray-200/70 shadow-sm">
              <Calendar className="w-5 h-5 text-gray-500 ml-2" />
              <Select value={month} onValueChange={setMonth}>
                <SelectTrigger className="w-[140px] border-none shadow-none focus:ring-0 h-9 text-sm font-medium">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="w-px h-5 bg-gray-300" />
              <Select value={year} onValueChange={setYear}>
                <SelectTrigger className="w-[100px] border-none shadow-none focus:ring-0 h-9 text-sm font-medium">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {YEARS.map((y) => (
                    <SelectItem key={y} value={y}>
                      {y}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-36 rounded-2xl bg-white/60 animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 text-red-800 p-6 rounded-2xl border border-red-200 text-center font-medium">
              Failed to load dashboard data. Please try again later.
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <StatsCard
                  title="Ad Revenue"
                  value={formatINR(metrics?.adRevenueMonth || 0)}
                  icon={Banknote}
                  iconColor={`text-[${PRIMARY}]`}
                  bgColor="bg-white"
                  // trend="+12%"
                  // trendUp={true}
                />
                <StatsCard
                  title="Subscription Revenue"
                  value={formatINR(metrics?.subscriptionRevenueMonth || 0)}
                  icon={CreditCard}
                  iconColor={`text-[${PRIMARY}]`}
                  bgColor="bg-white"
                  // trend="+5%"
                  // trendUp={true}
                />
                <StatsCard
                  title="Total Users"
                  value={metrics?.totalUsers.toLocaleString() || "0"}
                  icon={Users}
                  iconColor={`text-[${PRIMARY}]`}
                  bgColor="bg-white"
                  // trend="+142"
                  // trendUp={true}
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 mt-8">
                {/* Revenue Chart */}
                {/* <Card className="col-span-4 rounded-3xl border border-gray-200 shadow-md overflow-hidden bg-white">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-semibold text-gray-900">Revenue Breakdown</CardTitle>
                    <p className="text-sm text-gray-600">Monthly performance — weekly view</p>
                  </CardHeader>
                  <CardContent className="pl-1 pb-4">
                    <div className="h-[220px] sm:h-[280px] md:h-[340px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid
                            strokeDasharray="4 4"
                            stroke="#e2e8f0"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="name"
                            stroke="#64748b"
                            fontSize={13}
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            stroke="#64748b"
                            fontSize={13}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "white",
                              borderColor: "#e2e8f0",
                              borderRadius: "12px",
                              boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08)",
                            }}
                            formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
                            cursor={{ fill: "rgba(108,99,255,0.06)" }}
                          />
                          <Bar
                            dataKey="revenue"
                            fill={PRIMARY}
                            radius={[8, 8, 0, 0]}
                            barSize={48}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card> */}

                {/* KPI / Quick View Card */}
                {/* <Card className="col-span-3 rounded-3xl shadow-lg border-none overflow-hidden bg-gradient-to-br from-[#6C63FF] via-[#5A51E0] to-[#4F46E5] text-white">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-white text-xl font-semibold">Key Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="bg-white/18 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                      <h3 className="font-medium text-lg mb-2">Total Revenue</h3>
                      <div className="text-4xl font-bold tracking-tight">
                        {formatINR((metrics?.adRevenueMonth || 0) + (metrics?.subscriptionRevenueMonth || 0))}
                      </div>
                      <p className="text-sm text-white/80 mt-2">Combined earnings this month</p>
                    </div>

                    <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/15 flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-base">Active Users Now</h3>
                        <p className="text-sm text-white/75">Real-time online</p>
                      </div>
                      <div className="text-3xl font-bold">24</div>
                    </div>

                    <div className="bg-white/12 backdrop-blur-sm p-4 rounded-xl border border-white/10 text-center">
                      <p className="text-sm text-white/80">Avg. Revenue / User</p>
                      <p className="text-2xl font-bold mt-1">
                        {formatINR(
                          ((metrics?.adRevenueMonth || 0) + (metrics?.subscriptionRevenueMonth || 0)) /
                            (metrics?.totalUsers || 1)
                        )}
                      </p>
                    </div>
                  </CardContent>
                </Card> */}
              </div>
            </>
          )}
        </div>
      </div>
    </LayoutShell>
  );
}