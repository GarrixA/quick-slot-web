/* eslint-disable @typescript-eslint/no-explicit-any */
import baseAPI from "@/app/utils/config/api";
import Cookies from "js-cookie";

const businessCategoryApi = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getBusinessCategories: builder.query<any, void>({
      query: () => {
        const token = Cookies.get("access_token");
        return {
          url: "/business-categories",
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["businessCategory"],
    }),
    getBusinessCategory: builder.query<any, number>({
      query: (id: number) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business-categories/${id}`,
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["businessCategory"],
    }),
    createBusinessCategory: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get("access_token");
        return {
          url: "/business-categories",
          method: "POST",
          body,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["businessCategory"],
    }),
    updateBusinessCategory: builder.mutation<any, { id: number; data: any }>({
      query: ({ id, data }) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business-categories/${id}`,
          method: "PUT",
          body: data,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["businessCategory"],
    }),
    deleteBusinessCategory: builder.mutation<any, number>({
      query: (id: number) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business-categories/${id}`,
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["businessCategory"],
    }),
  }),
});

export const {
  useGetBusinessCategoriesQuery,
  useGetBusinessCategoryQuery,
  useCreateBusinessCategoryMutation,
  useUpdateBusinessCategoryMutation,
  useDeleteBusinessCategoryMutation,
} = businessCategoryApi;

