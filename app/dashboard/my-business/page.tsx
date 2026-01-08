"use client";

import { useState } from "react";
import Image from "next/image";
import DashboardLayout from "@/app/components/layout/DashboardLayout";

export default function MyBusinessPage() {
  const [activeTab, setActiveTab] = useState("Income");
  const [activeSubTab, setActiveSubTab] = useState("Services");

  const mainTabs = [
    "Inventory Management",
    "Income",
    "Expense",
    "Employees",
    "Delivery",
    "Payroll & Tips",
    "Tax & Compliance",
  ];

  const subTabs = ["Services", "Products"];

  const incomes = [
    { item: "ROG Laptop", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Annisa Kim", amount: "$1300", paidBy: "Cash", status: "Approved" },
    { item: "Macbook M1 Pro", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Alex Rons", amount: "$1250", paidBy: "Cash", status: "Pending" },
    { item: "Iphone 14", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Vinnales", amount: "$1300", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Fold", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Shakir Rai", amount: "$1450", paidBy: "Cash", status: "Pending" },
    { item: "MSI Monitor", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Jack Guy", amount: "$550", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Fold", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Shakir Rai", amount: "$1450", paidBy: "Cash", status: "Pending" },
    { item: "I Watch", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Jacob Onic", amount: "$800", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Flip", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Michael", amount: "$1350", paidBy: "Cash", status: "Pending" },
    { item: "Mi Watch", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Vin Diesel", amount: "$750", paidBy: "Cash", status: "Approved" },
    { item: "Macbook M2", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Sugiyono", amount: "$1250", paidBy: "Cash", status: "Pending" },
  ];

  const expenses = [
    { item: "ROG Laptop", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Annisa Kim", amount: "$1300", paidBy: "Cash", status: "Approved" },
    { item: "Macbook M1 Pro", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Alex Rons", amount: "$1250", paidBy: "Cash", status: "Pending" },
    { item: "Iphone 14", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Vinnales", amount: "$1300", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Fold", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Shakir Rai", amount: "$1450", paidBy: "Cash", status: "Pending" },
    { item: "MSI Monitor", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Jack Guy", amount: "$550", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Fold", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Shakir Rai", amount: "$1450", paidBy: "Cash", status: "Pending" },
    { item: "IWatch", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Jacob Omic", amount: "$800", paidBy: "Cash", status: "Approved" },
    { item: "Samsung Flip", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Michael", amount: "$1350", paidBy: "Cash", status: "Pending" },
    { item: "Mi Watch", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Vin Diesel", amount: "$750", paidBy: "Cash", status: "Approved" },
    { item: "Macbook M2", purchaseFrom: "Amazon", purchaseDate: "5 Jan 2022", purchaseBy: "Sugiyono", amount: "$1250", paidBy: "Cash", status: "Pending" },
  ];

  const employees = [
    { name: "Daffa Naufal", role: "UI/UX Designer", email: "daffanaufal@gmail.com", phone: "+6212345678", employeeId: "GGL-001", project: "Video Call App", status: "Working" },
    { name: "James Kiler", role: "UI/UX Designer", email: "jameskiler@gmail.com", phone: "+6223456789", employeeId: "BIT-001", project: "Coffe App", status: "Working" },
    { name: "Richard Will", role: "UI/UX Designer", email: "richardwill@gmail.com", phone: "+6234567890", employeeId: "DNA-001", project: "Crypto App", status: "Working" },
    { name: "James Wyne", role: "UI/UX Designer", email: "jameswyne@gmail.com", phone: "+6245678901", employeeId: "TKD-001", project: "Business App", status: "Working" },
    { name: "Jonas Okoye", role: "UI/UX Designer", email: "jonasokoye@gmail.com", phone: "+6256789012", employeeId: "SHP-001", project: "Bank App", status: "Working" },
    { name: "Jack Bruce", role: "UI/UX Designer", email: "jackbruce@gmail.com", phone: "+6267890123", employeeId: "LZD-001", project: "Ui Kit Rent Car", status: "Working" },
    { name: "Shakir Ramzi", role: "UI/UX Designer", email: "shakirramzi@gmail.com", phone: "+627890123", employeeId: "GJK-001", project: "UiKit Manager", status: "Working" },
    { name: "Michael Vin", role: "3D Designer", email: "michaelvin@gmail.com", phone: "+628901234", employeeId: "GRB-001", project: "3D Icon Healty", status: "Working" },
    { name: "Ronin Tej", role: "3D Designer", email: "ronintej@gmail.com", phone: "+6201234567", employeeId: "OVO-001", project: "3D Icon Car", status: "Working" },
  ];

  const products = [
    {
      title: "President Apart",
      location: "Mokondo Street No.198",
      price: "$20/night",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "President Apart",
      location: "Mokondo Street No.198",
      price: "$20/night",
      image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "President Apart",
      location: "Mokondo Street No.198",
      price: "$20/night",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "President Apart",
      location: "Mokondo Street No.198",
      price: "$20/night",
      image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Business</h1>
        <p className="text-gray-600">Manage your business operations, income, expenses, and employees</p>
      </div>
          {/* Top Tabs */}
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 overflow-x-auto">
              {mainTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Conditional Content Based on Active Tab */}
          {activeTab === "Income" ? (
            <>
              {/* Incomes Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Incomes</h2>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg font-semibold hover:opacity-90 transition whitespace-nowrap">
                    + New Income
                  </button>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Data</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>2025</option>
                  </select>
                </div>

                {/* Incomes Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Item</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase From</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase Date</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase By</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Paid By</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {incomes.map((income, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-3 px-4 text-sm text-gray-800 font-medium">{income.item}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{income.purchaseFrom}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{income.purchaseDate}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-200">
                                <Image
                                  src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`}
                                  alt={income.purchaseBy}
                                  width={32}
                                  height={32}
                                  className="object-cover"
                                />
                              </div>
                              <span className="text-sm text-gray-800">{income.purchaseBy}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm font-semibold text-gray-800">{income.amount}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{income.paidBy}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              income.status === "Approved"
                                ? "bg-green-100 text-green-700"
                                : "bg-purple-100 text-purple-700"
                            }`}>
                              {income.status}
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

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Showing 1 to 10 of 90 entries</p>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Previous</button>
                    <button className="px-3 py-1 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg text-sm font-semibold">1</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">2</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Next</button>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === "Expense" ? (
            <>
              {/* Expenses Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Expenses</h2>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg font-semibold hover:opacity-90 transition whitespace-nowrap">
                    + New Expense
                  </button>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Data</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>2022</option>
                  </select>
                </div>

                {/* Expenses Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Item</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase From</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase Date</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Purchase By</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Paid By</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expenses.map((expense, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-3 px-4 text-sm text-gray-800 font-medium">{expense.item}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{expense.purchaseFrom}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{expense.purchaseDate}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-full overflow-hidden bg-gray-200">
                                <Image
                                  src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`}
                                  alt={expense.purchaseBy}
                                  width={32}
                                  height={32}
                                  className="object-cover"
                                />
                              </div>
                              <span className="text-sm text-gray-800">{expense.purchaseBy}</span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm font-semibold text-gray-800">{expense.amount}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{expense.paidBy}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              expense.status === "Approved"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}>
                              {expense.status}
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

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Showing 1 to 10 of 90 entries</p>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Previous</button>
                    <button className="px-3 py-1 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg text-sm font-semibold">1</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">2</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">Next</button>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === "Employees" ? (
            <>
              {/* Employees Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Employees</h2>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg font-semibold hover:opacity-90 transition whitespace-nowrap">
                    + New Employee
                  </button>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>All Data</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>August</option>
                  </select>
                </div>

                {/* Employees Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Phone Number</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Employees ID</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Projects</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.map((employee, index) => (
                        <tr key={index} className="border-b border-gray-100">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-200">
                                <Image
                                  src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`}
                                  alt={employee.name}
                                  width={40}
                                  height={40}
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-gray-800">{employee.name}</p>
                                <p className="text-xs text-gray-500">{employee.role}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{employee.email}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{employee.phone}</td>
                          <td className="py-3 px-4 text-sm text-gray-800 font-medium">{employee.employeeId}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{employee.project}</td>
                          <td className="py-3 px-4">
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              {employee.status}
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

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Showing 1 to 9 of 90 entries</p>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-400 cursor-not-allowed" disabled>Previous</button>
                    <button className="px-3 py-1 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg text-sm font-semibold">1</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-100">2</button>
                    <button className="px-3 py-1 border border-gray-300 rounded-lg text-sm text-gray-400 cursor-not-allowed" disabled>Next</button>
                  </div>
                </div>
              </div>
            </>
          ) : activeTab === "Payroll & Tips" ? (
            <>
              {/* Payroll & Tips Section */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Incomes</h2>
                  <button className="px-6 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg font-semibold hover:opacity-90 transition whitespace-nowrap">
                    + New Payroll
                  </button>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700">
                    <option>All Data</option>
                  </select>
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700">
                    <option>2025</option>
                  </select>
                </div>

                {/* Incomes Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchase From</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchase Date</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchase By</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Paid By</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {incomes.map((income, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{income.item}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{income.purchaseFrom}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{income.purchaseDate}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 rounded-full overflow-hidden mr-2">
                                <Image src={`https://images.unsplash.com/photo-${1507003211169 + index}?auto=format&fit=crop&w=100&q=80`} alt={income.purchaseBy} width={32} height={32} className="object-cover" />
                              </div>
                              {income.purchaseBy}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{income.amount}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{income.paidBy}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${income.status === "Approved" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                              {income.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-gray-600 hover:text-gray-900 mr-2">
                              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                            <button className="text-gray-600 hover:text-gray-900">
                              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between mt-6">
                  <div className="text-sm text-gray-600">
                    Showing 1 to 10 of 90 entries
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Previous</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-[#6d28d9] to-[#4c1d95]">1</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">2</button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Next</button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Sub-tabs and Add New Button */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  {subTabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveSubTab(tab)}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition ${
                        activeSubTab === tab
                          ? "bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white"
                          : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button className="px-6 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg font-semibold hover:opacity-90 transition">
                  Add New
                </button>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition"
                  >
                    <div className="relative h-48">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-gray-800 mb-2">{product.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <span>{product.location}</span>
                      </div>
                      <p className="text-lg font-bold text-[#6d28d9]">{product.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
    </DashboardLayout>
  );
}

