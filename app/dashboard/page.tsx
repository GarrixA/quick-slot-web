"use client";

import { useState } from "react";
import Image from "next/image";
import DashboardLayout from "@/app/components/layout/DashboardLayout";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState("2022");

  const summaryCards = [
    { title: "Bookings", value: "4.732", icon: "folder" },
    { title: "Clients", value: "1.627", icon: "users" },
    { title: "Added Stock", value: "3.275", icon: "box" },
    { title: "Employees", value: "6.187", icon: "employees" },
  ];

  const metrics = [
    { title: "New Employees", value: "200", change: "+10%", positive: true },
    { title: "Earnings", value: "$2,80,00", change: "+20%", positive: true },
    { title: "Expenses", value: "$16,70", change: "-5%", positive: false },
    { title: "Profit", value: "$20,15", change: "-8%", positive: false },
  ];

  const tasks = [
    { label: "Today Leave", current: 12, total: 60 },
    { label: "Pending invoice", current: 15, total: 90 },
    { label: "Complete Projects", current: 90, total: 120 },
    { label: "Open Tickets", current: 20, total: 120 },
    { label: "Closed Tickets", current: 80, total: 100 },
  ];

  const bookingStats = [
    { label: "Completed", count: 186, color: "bg-[#6d28d9]" },
    { label: "Inprogress", count: 47, color: "bg-[#7c3aed]" },
    { label: "On Hold", count: 23, color: "bg-[#8b5cf6]" },
    { label: "Review", count: 48, color: "bg-[#a78bfa]" },
    { label: "Pending", count: 54, color: "bg-[#c4b5fd]" },
  ];

  const absentEmployees = [
    { name: "Martin Lewis", role: "CEO at Bukalapak", date: "4 Sep 2022", status: "Pending" },
    { name: "Sofia Annisa", role: "CEO at Tokopedia", date: "3 Sep 2022", status: "Approved" },
    { name: "Shakir Ramal", role: "CEO at Diena", date: "2 Sep 2022", status: "Approved" },
  ];

  const clients = [
    { name: "Martin Lewis", email: "martinlewis@gmail.com", paymentType: "Paypal", date: "17.08.2022 10:00 AM", amount: "$200", status: "Inactive" },
    { name: "Sofia Annisa", email: "annisasofia@gmail.com", paymentType: "Paypal", date: "16.08.2022 10:00 AM", amount: "$170", status: "Active" },
    { name: "Shakir Ramal", email: "shakiramal@gmail.com", paymentType: "Paypal", date: "16.08.2022 10:00 AM", amount: "$350", status: "Inactive" },
    { name: "Marius Okoye", email: "mariusokoye@gmail.com", paymentType: "Paypal", date: "14.08.2022 10:00 AM", amount: "$570", status: "Active" },
  ];

  return (
    <DashboardLayout>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {summaryCards.map((card, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`h-12 w-12 rounded-lg bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center`}>
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {card.icon === "folder" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />}
                      {card.icon === "users" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />}
                      {card.icon === "box" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />}
                      {card.icon === "employees" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />}
                    </svg>
                  </div>
                </div>
                <h3 className="text-gray-600 text-sm mb-1">{card.title}</h3>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Total Revenue Chart */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Total Revenue</h3>
                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                  <option>2022</option>
                </select>
              </div>
              <div className="h-64">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <line key={i} x1="50" y1={20 + i * 30} x2="350" y2={20 + i * 30} stroke="#e5e7eb" strokeWidth="1" />
                  ))}
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month, i) => (
                    <g key={month}>
                      <rect x={60 + i * 50} y={140} width="20" height="40" fill="#6d28d9" rx="2" />
                      <rect x={85 + i * 50} y={120} width="20" height="60" fill="#4c1d95" rx="2" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            {/* Sales Overview Chart */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Sales Overview</h3>
                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                  <option>2022</option>
                </select>
              </div>
              <div className="h-64">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <path d="M 50 150 Q 100 120, 150 130 T 250 100 T 350 90" fill="none" stroke="#6d28d9" strokeWidth="3" />
                  <path d="M 50 160 Q 100 130, 150 140 T 250 110 T 350 100" fill="none" stroke="#4c1d95" strokeWidth="3" />
                </svg>
              </div>
            </div>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {metrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-600 text-sm mb-2">{metric.title}</h3>
                <p className="text-2xl font-bold text-gray-800 mb-2">{metric.value}</p>
                <p className={`text-sm font-semibold ${metric.positive ? "text-green-600" : "text-red-600"}`}>
                  {metric.change}
                </p>
                <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] rounded-full" style={{ width: "60%" }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Three Column Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left Column - Tasks */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">Lorem ipsum</h3>
              <div className="space-y-4">
                {tasks.map((task, index) => (
                  <div key={index}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">{task.label}</span>
                      <span className="text-gray-800 font-semibold">{task.current}/{task.total}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] rounded-full" style={{ width: `${(task.current / task.total) * 100}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle Column - Booking Statistics */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Booking Statistic</h3>
              <p className="text-sm text-gray-600 mb-6">Total Tasks 476, Overdue Tasks 23</p>
              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg className="transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#6d28d9" strokeWidth="8" strokeDasharray={`${186 * 2.5} ${476 * 2.5}`} />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-[#6d28d9]">186</p>
                    <p className="text-xs text-gray-600">Task</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                {bookingStats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${stat.color}`}></div>
                      <span className="text-gray-600">{stat.label}</span>
                    </div>
                    <span className="text-gray-800 font-semibold">{stat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Today Absent */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Today Absent</h3>
                <span className="bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white text-xs font-semibold px-2 py-1 rounded-full">4</span>
              </div>
              <div className="space-y-4">
                {absentEmployees.map((employee, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full overflow-hidden bg-gray-200">
                      <Image
                        src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`}
                        alt={employee.name}
                        width={48}
                        height={48}
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{employee.name}</p>
                      <p className="text-xs text-gray-600">{employee.role}</p>
                      <p className="text-xs text-gray-500">{employee.date}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      employee.status === "Approved" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                    }`}>
                      {employee.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Clients Payment Table */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-800">Clients Payment</h3>
              <div className="flex items-center gap-3">
                <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                  <option>All Data</option>
                </select>
                <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                  <option>2022</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Payment Type</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Paid Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Paid Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((client, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-200">
                            <Image
                              src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`}
                              alt={client.name}
                              width={40}
                              height={40}
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <span className="font-medium text-gray-800">{client.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{client.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{client.paymentType}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{client.date}</td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-800">{client.amount}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          client.status === "Active" ? "text-green-600" : "text-red-600"
                        }`}>
                          <span className={`h-2 w-2 rounded-full ${
                            client.status === "Active" ? "bg-green-600" : "bg-red-600"
                          }`}></span>
                          {client.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1 text-gray-400 hover:text-red-600">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                          <button className="p-1 text-gray-400 hover:text-blue-600">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">Showing 1 to 4 of 20 entries</p>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Previous</button>
                <button className="px-3 py-1 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg text-sm font-semibold">1</button>
                <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">2</button>
                <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Next</button>
              </div>
            </div>
          </div>
    </DashboardLayout>
  );
}
