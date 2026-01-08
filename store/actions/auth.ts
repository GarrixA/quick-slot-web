/* eslint-disable @typescript-eslint/no-explicit-any */

import Cookies from 'js-cookie';
import baseAPI from '@/app/utils/config/api';
const token = Cookies.get('access_token');
const userApi = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<any, any>({
      query: (body: any) => ({
        url: '/auth/login',
        method: 'POST',
        body,
      }),
    }),
    register: builder.mutation<any, any>({
      query: (body: any) => ({
        url: '/auth/register',
        method: 'POST',
        body,
      }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
    }),
    forgotPassword: builder.mutation<any, any>({
      query: (body: any) => ({
        url: '/auth/forgot-password',
        method: 'POST',
        body,
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    resetPassword: builder.mutation<
      any,
      { token: string; new_password: string; confirm_new_password: string }
    >({
      query: ({ token, new_password, confirm_new_password }) => ({
        url: `/auth/reset-password/${token}`,
        method: 'PATCH',
        body: { new_password, confirm_new_password },
        headers: {
          'Content-Type': 'application/json',
        },
      }),
    }),
    changePassword: builder.mutation<any, any>({
      query: (body: any) => ({
        url: '/auth/change-password',
        method: 'PATCH',
        body,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      }),
    }),
    verify: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get('access_token');
        return {
          url: '/auth/verify',
          method: 'POST',
          body,
          headers: token
            ? {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              }
            : {
                'Content-Type': 'application/json',
              },
        };
      },
    }),
    createEmployee: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get('access_token');
        return {
          url: '/auth/create-employee',
          method: 'POST',
          body,
          headers: token
            ? {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
              }
            : {
                'Content-Type': 'application/json',
              },
        };
      },
    }),
    profile: builder.query<any, void>({
      query: () => {
        const token = Cookies.get('access_token');
        return {
          url: '/auth/profile',
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        };
      },
    }),
    updateProfile: builder.mutation<any, any>({
      query: (body: any) => {
        const token = Cookies.get('access_token');
        return {
          url: '/auth/profile/update',
          method: 'PUT',
          body,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        };
      },
    }),
    confirmEmail: builder.query<any, string>({
      query: (confirmToken: string) => ({
        url: `/auth/confirm/${confirmToken}`,
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useVerifyMutation,
  useCreateEmployeeMutation,
  useProfileQuery,
  useUpdateProfileMutation,
  useConfirmEmailQuery,
} = userApi;
