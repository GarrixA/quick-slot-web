/* eslint-disable @typescript-eslint/no-explicit-any */
import baseAPI from "@/app/utils/config/api";
import Cookies from "js-cookie";

const token = Cookies.get("access_token");
const roleApi = baseAPI.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    role: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get("access_token");

        return {
          url: "/roles",
          method: "POST",
          body,
          headers: token
            ? {
                Authorization: `Bearer ${token}`,
              }
            : {},
        };
      },
      invalidatesTags: ["role"],
    }),
    allrole: builder.query<any, void>({
      query: () => ({
        url: "/roles",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }),
      providesTags: ["role"],
    }),
  }),
});

export const { useAllroleQuery, useRoleMutation } = roleApi;
