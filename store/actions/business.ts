/* eslint-disable @typescript-eslint/no-explicit-any */
import baseAPI from "@/app/utils/config/api";
import Cookies from "js-cookie";

const businessApi = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getBusinesses: builder.query<any, void>({
      query: () => {
        const token = Cookies.get("access_token");
        return {
          url: "/business",
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["business"],
    }),
    getBusiness: builder.query<any, number>({
      query: (id: number) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business/${id}`,
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["business"],
    }),
    createBusiness: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get("access_token");
        return {
          url: "/business",
          method: "POST",
          body,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["business"],
    }),
    updateBusiness: builder.mutation<any, { id: number; data: any }>({
      query: ({ id, data }) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business/${id}`,
          method: "PUT",
          body: data,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["business"],
    }),
    deleteBusiness: builder.mutation<any, number>({
      query: (id: number) => {
        const token = Cookies.get("access_token");
        return {
          url: `/business/${id}`,
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      invalidatesTags: ["business"],
    }),
    getMyBusinesses: builder.query<any, void>({
      query: () => {
        const token = Cookies.get("access_token");
        return {
          url: "/business/my-businesses",
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        };
      },
      providesTags: ["business"],
    }),
  }),
});

export const {
  useGetBusinessesQuery,
  useGetBusinessQuery,
  useCreateBusinessMutation,
  useUpdateBusinessMutation,
  useDeleteBusinessMutation,
  useGetMyBusinessesQuery,
} = businessApi;

