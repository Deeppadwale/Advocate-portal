import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

export const firmMasterApi = createApi({
  reducerPath: "firmMasterApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include", // ✅ include cookies (JWT + encrypted data)
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["FirmMaster"],
  endpoints: (builder) => ({
    // --------------------------------------------------------
    // 🏢 CREATE NEW FIRM
    // --------------------------------------------------------
    createFirm: builder.mutation({
      query: (firmData) => ({
        url: "/firms/",
        method: "POST",
        body: firmData,
      }),
      invalidatesTags: ["FirmMaster"],
    }),

    // --------------------------------------------------------
    // 📋 FETCH ALL FIRMS
    // --------------------------------------------------------
    getFirms: builder.query({
      query: () => "/firms/",
      providesTags: ["FirmMaster"],
    }),

    // --------------------------------------------------------
    // 🔍 FETCH FIRM BY ID
    // --------------------------------------------------------
    getFirmById: builder.query({
      query: (firmCode) => `/firms/${firmCode}`,
      providesTags: (result, error, firmCode) => [
        { type: "FirmMaster", id: firmCode },
      ],
    }),

    // --------------------------------------------------------
    // ✏️ UPDATE FIRM
    // --------------------------------------------------------
    updateFirm: builder.mutation({
      query: ({ firmCode, ...updateData }) => ({
        url: `/firms/${firmCode}`,
        method: "PUT",
        body: updateData,
      }),
      invalidatesTags: (result, error, { firmCode }) => [
        { type: "FirmMaster", id: firmCode },
        "FirmMaster",
      ],
    }),

    // --------------------------------------------------------
    // ❌ DELETE FIRM
    // --------------------------------------------------------
    deleteFirm: builder.mutation({
      query: (firmCode) => ({
        url: `/firms/${firmCode}`,
        method: "DELETE",
      }),
      invalidatesTags: ["FirmMaster"],
    }),

    // --------------------------------------------------------
    // 🔐 FIRM LOGIN
    // --------------------------------------------------------
    firmLogin: builder.mutation({
      query: (credentials) => ({
        url: "/firms/login",
        method: "POST",
        body: credentials, // { Firm_name, Password }
      }),
    }),

    // --------------------------------------------------------
    // 🧾 GET CURRENT LOGGED-IN FIRM
    // --------------------------------------------------------
    getCurrentFirm: builder.query({
      query: () => "/firms/me",
    }),

    // --------------------------------------------------------
    // 🚪 LOGOUT
    // --------------------------------------------------------
    firmLogout: builder.mutation({
      query: () => ({
        url: "/firms/logout",
        method: "POST",
      }),
    }),
  }),
});

// ✅ Auto-generated hooks
export const {
  useCreateFirmMutation,
  useGetFirmsQuery,
  useGetFirmByIdQuery,
  useUpdateFirmMutation,
  useDeleteFirmMutation,
  useFirmLoginMutation,
  useGetCurrentFirmQuery,
  useFirmLogoutMutation,
} = firmMasterApi;
