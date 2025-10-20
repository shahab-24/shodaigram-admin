"use client";

import {
  Package,
  ShoppingCart,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "৳২,৪৫,৬৭৮",
      change: "+12.5%",
      isPositive: true,
      icon: DollarSign,
      bgColor: "from-emerald-500 to-green-600",
    },
    {
      title: "Total Orders",
      value: "১,২৩৪",
      change: "+8.2%",
      isPositive: true,
      icon: ShoppingCart,
      bgColor: "from-blue-500 to-cyan-600",
    },
    {
      title: "Total Products",
      value: "৫৬৭",
      change: "+5.1%",
      isPositive: true,
      icon: Package,
      bgColor: "from-purple-500 to-pink-600",
    },
    {
      title: "Total Customers",
      value: "৮৯০",
      change: "-2.4%",
      isPositive: false,
      icon: Users,
      bgColor: "from-orange-500 to-amber-600",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-1234",
      customer: "আব্দুল করিম",
      amount: "৳১,২৫০",
      status: "pending",
      time: "২ ঘন্টা আগে",
    },
    {
      id: "#ORD-1233",
      customer: "ফাতেমা বেগম",
      amount: "৳৮৫০",
      status: "delivered",
      time: "৫ ঘন্টা আগে",
    },
    {
      id: "#ORD-1232",
      customer: "রহিম মিয়া",
      amount: "৳২,১০০",
      status: "processing",
      time: "১ দিন আগে",
    },
    {
      id: "#ORD-1231",
      customer: "সালমা খাতুন",
      amount: "৳৬৫০",
      status: "cancelled",
      time: "১ দিন আগে",
    },
    {
      id: "#ORD-1230",
      customer: "করিম উদ্দিন",
      amount: "৳১,৪৫০",
      status: "delivered",
      time: "২ দিন আগে",
    },
  ];

  const topProducts = [
    { name: "টমেটো (১ কেজি)", sold: 450, revenue: "৳১৮,০০০", image: "🍅" },
    { name: "আম (১ ডজন)", sold: 320, revenue: "৳৩৮,৪০০", image: "🥭" },
    { name: "রুই মাছ (১ কেজি)", sold: 280, revenue: "৳৯৮,০০০", image: "🐟" },
    {
      name: "খাঁটি ঘি (৫০০ গ্রাম)",
      sold: 150,
      revenue: "৳৮২,৫০০",
      image: "🧈",
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-700",
        icon: Clock,
        label: "Pending",
      },
      processing: {
        bg: "bg-blue-100",
        text: "text-blue-700",
        icon: AlertCircle,
        label: "Processing",
      },
      delivered: {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: CheckCircle,
        label: "Delivered",
      },
      cancelled: {
        bg: "bg-red-100",
        text: "text-red-700",
        icon: XCircle,
        label: "Cancelled",
      },
    } as const;

    const s = styles[status as keyof typeof styles];
    const Icon = s.icon;
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${s.bg} ${s.text}`}
      >
        <Icon className="w-3.5 h-3.5" />
        {s.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-green-600 mb-1 sm:mb-2">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Welcome back! Here is what is happening with your store today.
          </p>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${stat.bgColor} rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon
                        className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                        strokeWidth={2.5}
                      />
                    </div>
                    <div
                      className={`flex items-center gap-1 text-xs sm:text-sm font-semibold ${
                        stat.isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {stat.isPositive ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                  <h3 className="text-gray-600 text-xs sm:text-sm font-medium mb-1">
                    {stat.title}
                  </h3>
                  <p className="text-2xl sm:text-3xl font-bold text-gray-800">
                    {stat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Recent Orders (matches overview card feel) */}
          <section className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                Recent Orders
              </h2>
              <button className="text-sm text-emerald-600 hover:text-emerald-700 font-semibold hover:underline shrink-0">
                View All
              </button>
            </div>

            {/* responsive grid like overview cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl border border-emerald-100 p-4 sm:p-5 hover:shadow-md transition-all duration-200 flex flex-col gap-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold md:font-bold text-gray-800 text-xs sm:text-base break-all">
                        {order.id}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600 truncate">
                        {order.customer}
                      </p>
                    </div>
                    <div className="shrink-0">
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <p className="text-[11px] sm:text-xs text-gray-500">
                      {order.time}
                    </p>
                    <p className="text-base sm:text-lg font-bold text-emerald-600">
                      {order.amount}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top Products (matches overview card feel) */}
          <section className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 min-w-0">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
                Top Products
              </h2>
            </div>

            {/* same grid cadence as stats on small, becomes list on very narrow */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              {topProducts.map((product, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-green-50 p-4 sm:p-5 hover:shadow-md transition-all duration-200 flex items-center gap-2 md:gap-4 sm:gap-4"
                >
                  <div className="w-10 h-10 p-0 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center text-xl sm:text-2xl shadow-sm shrink-0">
                    {product.image}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold  text-gray-800 text-xs sm:text-sm mb-0.5 line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-[6px] sm:text-xs text-gray-500">
                      Sold: {product.sold}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-sm sm:text-base font-semibold text-emerald-600 whitespace-nowrap">
                      {product.revenue}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
