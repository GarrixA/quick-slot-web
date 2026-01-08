"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/app/components/layout/DashboardLayout";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Loader2,
  Check,
  ChevronRight,
  MapPin,
  Building2,
  FileText,
  Eye,
  Mail,
  Phone,
  Globe,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react";
import {
  useGetMyBusinessesQuery,
  useCreateBusinessMutation,
  useUpdateBusinessMutation,
  useDeleteBusinessMutation,
} from "@/store/actions/business";
import { useGetBusinessCategoriesQuery } from "@/store/actions/businessCategory";
import { useToast } from "@/app/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";

interface Business {
  business_id?: number;
  id?: number; // Support both for compatibility
  owner_id?: number;
  legal_name: string;
  trade_name: string;
  contact_email: string;
  contact_phone: string;
  country: string;
  province: string;
  district: string;
  sector: string;
  cell: string;
  village: string;
  website_url: string;
  registered_at: string;
  category_id: number;
  description: string;
  is_active?: boolean;
  trust_score?: number;
  created_at?: string;
  updated_at?: string;
  Category?: {
    category_id: number;
    category_name: string;
    description: string;
    is_special_category: boolean;
  };
  TrustStatus?: {
    trust_status_id: number;
    status_name: string;
    description: string;
  };
  VerificationStatus?: {
    verification_status_id: number;
    status_name: string;
    description: string;
  };
}

const steps = [
  { id: 1, name: "Basic Information", icon: Building2 },
  { id: 2, name: "Location Details", icon: MapPin },
  { id: 3, name: "Business Details", icon: FileText },
];

export default function BusinessPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [viewingBusiness, setViewingBusiness] = useState<Business | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [formData, setFormData] = useState<Business>({
    legal_name: "",
    trade_name: "",
    contact_email: "",
    contact_phone: "",
    country: "",
    province: "",
    district: "",
    sector: "",
    cell: "",
    village: "",
    website_url: "",
    registered_at: "",
    category_id: 0,
    description: "",
  });

  const { data, isLoading, error, refetch } = useGetMyBusinessesQuery();
  const { data: categoriesData } = useGetBusinessCategoriesQuery();
  const [createBusiness, { isLoading: isCreating }] = useCreateBusinessMutation();
  const [updateBusiness, { isLoading: isUpdating }] = useUpdateBusinessMutation();
  const [deleteBusiness, { isLoading: isDeleting }] = useDeleteBusinessMutation();
  const { toast } = useToast();

  // Safely extract businesses array from API response
  const businesses = (() => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.data)) return data.data;
    if (data.data && Array.isArray(data.data.data)) return data.data.data;
    return [];
  })();

  // Safely extract categories array from API response (matching business-categories page pattern)
  const categories = (() => {
    if (!categoriesData) return [];
    // Try the same pattern as business-categories page
    const extracted = categoriesData?.data || categoriesData || [];
    return Array.isArray(extracted) ? extracted : [];
  })();

  const filteredBusinesses = businesses.filter((business: Business) => {
    if (!business || typeof business !== 'object') return false;
    return (
      (business.legal_name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (business.trade_name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
      (business.contact_email?.toLowerCase() || '').includes(searchQuery.toLowerCase())
    );
  });

  const handleOpenDialog = (business?: Business) => {
    if (business) {
      setEditingBusiness(business);
      // Format date for input field (YYYY-MM-DD)
      const registeredDate = business.registered_at
        ? new Date(business.registered_at).toISOString().split('T')[0]
        : "";
      
      setFormData({
        legal_name: business.legal_name || "",
        trade_name: business.trade_name || "",
        contact_email: business.contact_email || "",
        contact_phone: business.contact_phone || "",
        country: business.country || "",
        province: business.province || "",
        district: business.district || "",
        sector: business.sector || "",
        cell: business.cell || "",
        village: business.village || "",
        website_url: business.website_url || "",
        registered_at: registeredDate,
        category_id: business.category_id ? Number(business.category_id) : 0,
        description: business.description || "",
      });
    } else {
      setEditingBusiness(null);
      setFormData({
        legal_name: "",
        trade_name: "",
        contact_email: "",
        contact_phone: "",
        country: "",
        province: "",
        district: "",
        sector: "",
        cell: "",
        village: "",
        website_url: "",
        registered_at: "",
        category_id: 0,
        description: "",
      });
    }
    setCurrentStep(1);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingBusiness(null);
    setCurrentStep(1);
    setFormData({
      legal_name: "",
      trade_name: "",
      contact_email: "",
      contact_phone: "",
      country: "",
      province: "",
      district: "",
      sector: "",
      cell: "",
      village: "",
      website_url: "",
      registered_at: "",
      category_id: 0,
      description: "",
    });
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.legal_name &&
          formData.trade_name &&
          formData.contact_email &&
          formData.contact_phone
        );
      case 2:
        return !!(
          formData.country &&
          formData.province &&
          formData.district &&
          formData.sector &&
          formData.cell &&
          formData.village
        );
      case 3:
        return !!(
          formData.category_id > 0 &&
          formData.registered_at &&
          formData.description
        );
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    } else {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields before proceeding.",
      });
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields.",
      });
      return;
    }

    try {
      const businessId = editingBusiness?.business_id || editingBusiness?.id;
      if (editingBusiness && businessId) {
        await updateBusiness({
          id: businessId,
          data: formData,
        }).unwrap();
        toast({
          variant: "success",
          title: "Business Updated",
          description: "Business has been updated successfully.",
        });
      } else {
        await createBusiness(formData).unwrap();
        toast({
          variant: "success",
          title: "Business Created",
          description: "Business has been created successfully.",
        });
      }
      handleCloseDialog();
      refetch();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.data?.message || "Failed to save business. Please try again.",
      });
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteBusiness(id).unwrap();
      toast({
        variant: "success",
        title: "Business Deleted",
        description: "Business has been deleted successfully.",
      });
      setDeleteConfirmId(null);
      refetch();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.data?.message || "Failed to delete business. Please try again.",
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Businesses</h1>
          <p className="text-gray-600">Manage your business listings and information</p>
        </div>
        <button
          onClick={() => handleOpenDialog()}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity"
        >
          <Plus className="h-5 w-5" />
          <span>Add Business</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search businesses..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
          />
        </div>
      </div>

      {/* Businesses Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
          <Loader2 className="h-8 w-8 animate-spin text-[#6d28d9]" />
        </div>
      ) : error ? (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <p className="text-red-600">Failed to load businesses. Please try again.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Legal Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Trade Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredBusinesses.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      {searchQuery ? "No businesses found matching your search." : "No businesses yet. Create your first business!"}
                    </td>
                  </tr>
                ) : (
                  filteredBusinesses.map((business: Business) => {
                    const businessId = business.business_id || business.id;
                    return (
                      <tr key={businessId} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-medium text-gray-900">{business.legal_name}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="text-gray-900 font-medium">{business.trade_name}</span>
                            {business.Category && (
                              <span className="text-xs text-purple-600 mt-1">
                                {business.Category.category_name}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-600">{business.contact_email}</div>
                          <div className="text-sm text-gray-500">{business.contact_phone}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-600">
                            {business.district}, {business.province}
                          </div>
                          <div className="text-sm text-gray-500">{business.country}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setViewingBusiness(business);
                                setIsViewDialogOpen(true);
                              }}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleOpenDialog(business)}
                              className="p-2 text-[#6d28d9] hover:bg-purple-50 rounded-lg transition-colors"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setDeleteConfirmId(businessId!)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create/Edit Dialog with Multi-Step Form */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">
              {editingBusiness ? "Edit Business" : "Create New Business"}
            </DialogTitle>
            <DialogDescription>
              {editingBusiness
                ? "Update the business information"
                : "Fill in the details to create a new business"}
            </DialogDescription>
          </DialogHeader>

          {/* Progress Steps */}
          <div className="mt-6 mb-6">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const StepIcon = step.icon;
                const isActive = currentStep === step.id;
                const isCompleted = currentStep > step.id;
                const isLast = index === steps.length - 1;

                return (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] border-[#6d28d9] text-white"
                            : isCompleted
                            ? "bg-green-500 border-green-500 text-white"
                            : "bg-white border-gray-300 text-gray-400"
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-5 w-5" />
                        ) : (
                          <StepIcon className="h-5 w-5" />
                        )}
                      </div>
                      <span
                        className={`mt-2 text-xs font-medium ${
                          isActive ? "text-[#6d28d9]" : isCompleted ? "text-green-600" : "text-gray-500"
                        }`}
                      >
                        {step.name}
                      </span>
                    </div>
                    {!isLast && (
                      <div
                        className={`flex-1 h-0.5 mx-2 ${
                          isCompleted ? "bg-green-500" : "bg-gray-300"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Legal Name *
                  </label>
                  <input
                    type="text"
                    value={formData.legal_name}
                    onChange={(e) => setFormData({ ...formData, legal_name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., ABC Restaurant Ltd"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trade Name *
                  </label>
                  <input
                    type="text"
                    value={formData.trade_name}
                    onChange={(e) => setFormData({ ...formData, trade_name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., ABC Restaurant"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    value={formData.contact_email}
                    onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., contact@abcrestaurant.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Phone *
                  </label>
                  <input
                    type="tel"
                    value={formData.contact_phone}
                    onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., 9876543210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Website URL
                  </label>
                  <input
                    type="url"
                    value={formData.website_url}
                    onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="https://abcrestaurant.com"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Location Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Details</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country *
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., Rwanda"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Province *
                    </label>
                    <input
                      type="text"
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                      placeholder="e.g., Kigali"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      District *
                    </label>
                    <input
                      type="text"
                      value={formData.district}
                      onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                      placeholder="e.g., Nyarugenge"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Sector *
                    </label>
                    <input
                      type="text"
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                      placeholder="e.g., Kimisagara"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cell *
                    </label>
                    <input
                      type="text"
                      value={formData.cell}
                      onChange={(e) => setFormData({ ...formData, cell: e.target.value })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                      placeholder="e.g., Cell 1"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Village *
                  </label>
                  <input
                    type="text"
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., Village A"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Business Details */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Details</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category_id > 0 ? String(formData.category_id) : ""}
                    onChange={(e) => {
                      const selectedValue = e.target.value;
                      if (selectedValue && selectedValue !== "") {
                        const categoryId = parseInt(selectedValue, 10);
                        if (!isNaN(categoryId)) {
                          setFormData((prev) => ({ ...prev, category_id: categoryId }));
                        }
                      } else {
                        setFormData((prev) => ({ ...prev, category_id: 0 }));
                      }
                    }}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                  >
                    <option value="">Select a category</option>
                    {categories.length > 0 ? (
                      categories.map((category: any, index: number) => {
                        // Handle different possible category structures
                        const categoryId = category?.id ?? category?.category_id ?? index;
                        const categoryName = category?.category_name ?? category?.name ?? `Category ${index + 1}`;
                        
                        // Only render if we have a valid ID
                        if (!categoryId || categoryId === 0) return null;
                        
                        return (
                          <option key={categoryId} value={String(categoryId)}>
                            {categoryName}
                          </option>
                        );
                      }).filter(Boolean)
                    ) : (
                      <option value="" disabled>
                        {categoriesData ? "No categories available. Please create categories first." : "Loading categories..."}
                      </option>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Registration Date *
                  </label>
                  <input
                    type="date"
                    value={formData.registered_at}
                    onChange={(e) => setFormData({ ...formData, registered_at: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6d28d9]/20 focus:border-[#6d28d9]"
                    placeholder="e.g., A premium restaurant serving local and international cuisine"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Previous
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseDialog}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isCreating || isUpdating}
                    className="px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {(isCreating || isUpdating) && <Loader2 className="h-4 w-4 animate-spin" />}
                    {editingBusiness ? "Update" : "Create"}
                  </button>
                )}
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Business Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
          {viewingBusiness && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">
                  {viewingBusiness.trade_name}
                </DialogTitle>
                <DialogDescription>{viewingBusiness.legal_name}</DialogDescription>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Status Section */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-2">Verification Status</p>
                    {viewingBusiness.VerificationStatus ? (
                      <>
                        {viewingBusiness.VerificationStatus.status_name === "VERIFIED" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                            <CheckCircle className="h-3 w-3" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                            <AlertCircle className="h-3 w-3" />
                            {viewingBusiness.VerificationStatus.status_name}
                          </span>
                        )}
                        {viewingBusiness.VerificationStatus.description && (
                          <p className="text-xs text-gray-600 mt-1">{viewingBusiness.VerificationStatus.description}</p>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-gray-500">Not available</span>
                    )}
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500 mb-2">Trust Status</p>
                    {viewingBusiness.TrustStatus ? (
                      <>
                        {viewingBusiness.TrustStatus.status_name === "TRUSTED" ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                            <CheckCircle className="h-3 w-3" />
                            Trusted
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                            <XCircle className="h-3 w-3" />
                            {viewingBusiness.TrustStatus.status_name}
                          </span>
                        )}
                        {viewingBusiness.TrustStatus.description && (
                          <p className="text-xs text-gray-600 mt-1">{viewingBusiness.TrustStatus.description}</p>
                        )}
                      </>
                    ) : (
                      <span className="text-xs text-gray-500">Not available</span>
                    )}
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{viewingBusiness.contact_email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">{viewingBusiness.contact_phone}</span>
                    </div>
                    {viewingBusiness.website_url && (
                      <div className="flex items-center gap-2 text-sm">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <a
                          href={viewingBusiness.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#6d28d9] hover:underline"
                        >
                          {viewingBusiness.website_url}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      {viewingBusiness.village}, {viewingBusiness.cell}
                    </p>
                    <p className="text-sm text-gray-600">
                      {viewingBusiness.sector}, {viewingBusiness.district}
                    </p>
                    <p className="text-sm text-gray-600">
                      {viewingBusiness.province}, {viewingBusiness.country}
                    </p>
                  </div>
                </div>

                {/* Business Details */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Business Details</h3>
                  <div className="space-y-2 text-sm">
                    {viewingBusiness.Category && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">Category</span>
                        <span className="font-semibold text-gray-900">{viewingBusiness.Category.category_name}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Registration Date</span>
                      <span className="font-semibold text-gray-900">
                        {viewingBusiness.registered_at
                          ? new Date(viewingBusiness.registered_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })
                          : 'N/A'}
                      </span>
                    </div>
                    {viewingBusiness.trust_score !== undefined && (
                      <div className="flex items-center justify-between py-2 border-b border-gray-200">
                        <span className="text-gray-600">Trust Score</span>
                        <span className="font-semibold text-gray-900">{viewingBusiness.trust_score}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between py-2 border-b border-gray-200">
                      <span className="text-gray-600">Status</span>
                      <span className={`font-semibold ${viewingBusiness.is_active ? 'text-green-600' : 'text-gray-600'}`}>
                        {viewingBusiness.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                {viewingBusiness.description && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-sm text-gray-600">{viewingBusiness.description}</p>
                  </div>
                )}

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Created At</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {viewingBusiness.created_at
                        ? new Date(viewingBusiness.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Last Updated</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {viewingBusiness.updated_at
                        ? new Date(viewingBusiness.updated_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 mt-4">
                <button
                  onClick={() => setIsViewDialogOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setIsViewDialogOpen(false);
                    handleOpenDialog(viewingBusiness);
                  }}
                  className="px-4 py-2 bg-gradient-to-r from-[#6d28d9] to-[#4c1d95] text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Edit Business
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmId !== null} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Delete Business</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this business? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 mt-4">
            <button
              onClick={() => setDeleteConfirmId(null)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
              disabled={isDeleting}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isDeleting && <Loader2 className="h-4 w-4 animate-spin" />}
              Delete
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}

