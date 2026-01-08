import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import Cookies from 'js-cookie';

import { RootState } from '@/store/index';
import { BASE_API_URL } from './constants';

const baseAPI = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_API_URL,
    prepareHeaders: async (headers, { getState }) => {
      const {
        appReducer: { token },
      } = getState() as RootState;
      
      // Get token from Redux state or cookies
      const authToken = token || Cookies.get('access_token');
      if (authToken) {
        headers.set('Authorization', `Bearer ${authToken}`);
      }
      
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: [
    'role',
    'businessCategory',
    'business',
  ],
  endpoints: () => ({}),
});

export default baseAPI;
