"use client";

import { useState } from "react";
import DashboardLayout from "@/app/components/layout/DashboardLayout";
import { FileText, Download, Eye, Trash2, Upload, Search, Folder } from "lucide-react";

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const documents = [
    {
      id: 1,
      name: "Business License",
      type: "PDF",
      size: "2.4 MB",
      uploaded: "2024-01-10",
      category: "Legal",
    },
    {
      id: 2,
      name: "Tax Return 2023",
      type: "PDF",
      size: "1.8 MB",
      uploaded: "2024-01-08",
      category: "Tax",
    },
    {
      id: 3,
      name: "Employee Handbook",
      type: "DOCX",
      size: "3.2 MB",
      uploaded: "2024-01-05",
      category: "HR",
    },
    {
      id: 4,
      name: "Invoice Template",
      type: "DOCX",
      size: "0.5 MB",
      uploaded: "2024-01-03",
      category: "Templates",
    },
    {
      id: 5,
      name: "Contract Agreement",
      type: "PDF",
      size: "1.2 MB",
      uploaded: "2023-12-28",
      category: "Legal",
    },
    {
      id: 6,
      name: "Financial Report Q4",
      type: "XLSX",
      size: "4.1 MB",
      uploaded: "2023-12-20",
      category: "Financial",
    },
  ];

  const categories = ["All", "Legal", "Tax", "HR", "Templates", "Financial"];

  const filteredDocuments = documents.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Documents</h1>
          <p className="text-gray-600">Manage and organize your business documents</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity">
          <Upload className="h-5 w-5" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search documents..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredDocuments.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-[#6d28d9] to-[#4c1d95] flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded">
                {doc.type}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{doc.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Folder className="h-4 w-4" />
              <span>{doc.category}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <span>{doc.size}</span>
              <span>{doc.uploaded}</span>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-[#6d28d9] hover:bg-purple-50 rounded-lg transition-colors text-sm font-medium">
                <Eye className="h-4 w-4" />
                View
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium">
                <Download className="h-4 w-4" />
                Download
              </button>
              <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Storage Info */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Storage Usage</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">13.2 MB of 1 GB used</span>
          <span className="text-sm font-semibold text-gray-900">1.3%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] rounded-full"
            style={{ width: "1.3%" }}
          ></div>
        </div>
      </div>
    </DashboardLayout>
  );
}

