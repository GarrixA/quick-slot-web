"use client";

import { useState } from "react";
import DashboardLayout from "@/app/components/layout/DashboardLayout";
import { Download, TrendingUp, TrendingDown, DollarSign, Users, Calendar } from "lucide-react";

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  const stats = [
    { label: "Total Revenue", value: "$45,231", change: "+12.5%", positive: true, icon: DollarSign },
    { label: "Active Customers", value: "1,234", change: "+8.2%", positive: true, icon: Users },
    { label: "Bookings", value: "342", change: "-3.1%", positive: false, icon: Calendar },
    { label: "Growth Rate", value: "18.2%", change: "+5.4%", positive: true, icon: TrendingUp },
  ];

  const reportData = [
    { month: "Jan", revenue: 12000, expenses: 8000, profit: 4000 },
    { month: "Feb", revenue: 15000, expenses: 9000, profit: 6000 },
    { month: "Mar", revenue: 18000, expenses: 10000, profit: 8000 },
    { month: "Apr", revenue: 22000, expenses: 11000, profit: 11000 },
    { month: "May", revenue: 25000, expenses: 12000, profit: 13000 },
    { month: "Jun", revenue: 28000, expenses: 13000, profit: 15000 },
  ];

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Track your business performance and insights</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity">
          <Download className="h-5 w-5" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Period Selector */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Period:</span>
          {["week", "month", "quarter", "year"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? "bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                {stat.positive ? (
                  <TrendingUp className="h-5 w-5 text-green-500" />
                ) : (
                  <TrendingDown className="h-5 w-5 text-red-500" />
                )}
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</p>
              <p className={`text-sm font-semibold ${stat.positive ? "text-green-600" : "text-red-600"}`}>
                {stat.change} from last period
              </p>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Revenue Overview</h3>
        <div className="h-64 flex items-end justify-between gap-4">
          {reportData.map((data, index) => {
            const maxValue = Math.max(...reportData.map(d => d.revenue));
            const revenueHeight = (data.revenue / maxValue) * 100;
            const expensesHeight = (data.expenses / maxValue) * 100;
            
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full h-48 flex items-end justify-center gap-1 mb-2">
                  <div
                    className="w-full bg-gradient-to-t from-[#6d28d9] to-[#8b5cf6] rounded-t"
                    style={{ height: `${revenueHeight}%` }}
                  ></div>
                  <div
                    className="w-full bg-gray-300 rounded-t"
                    style={{ height: `${expensesHeight}%` }}
                  ></div>
                </div>
                <span className="text-xs font-medium text-gray-600">{data.month}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-gradient-to-r from-[#6d28d9] to-[#8b5cf6]"></div>
            <span className="text-sm text-gray-600">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-gray-300"></div>
            <span className="text-sm text-gray-600">Expenses</span>
          </div>
        </div>
      </div>

      {/* Detailed Report Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Detailed Report</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Month
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Expenses
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Profit
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Growth
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportData.map((data, index) => {
                const prevRevenue = index > 0 ? reportData[index - 1].revenue : data.revenue;
                const growth = ((data.revenue - prevRevenue) / prevRevenue) * 100;
                
                return (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                      {data.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      ${data.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                      ${data.expenses.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-semibold text-green-600">
                      ${data.profit.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`font-semibold ${growth >= 0 ? "text-green-600" : "text-red-600"}`}>
                        {growth >= 0 ? "+" : ""}{growth.toFixed(1)}%
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

