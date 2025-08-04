import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import secureStorage from '../../../util/secureStorage';

export const carApi = createApi({
  reducerPath: 'carApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://car-nextjs-api.cheatdev.online/',
    prepareHeaders: (headers) => {
      const token = secureStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: 'login',
        method: 'POST',
        body: credentials,
      }),
    }),
    getCars: builder.query({
      query: () => 'cars?skip=0&limit=100',
    }),
  }),
});

export const { useLoginMutation, useGetCarsQuery } = carApi;
