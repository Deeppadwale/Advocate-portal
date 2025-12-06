// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

// export const companyApi = createApi({
//   reducerPath: "companyApi",
//   baseQuery: fetchBaseQuery({
//     baseUrl: API_BASE_URL,
//     credentials: "include", // include cookies / JWT if needed
//     prepareHeaders: (headers) => {
//       headers.set("Content-Type", "application/json");
//       return headers;
//     },
//   }),
//   tagTypes: ["Company"],
//   endpoints: (builder) => ({
//     // --------------------------------------------------------
//     // 🏢 CREATE NEW COMPANY
//     // --------------------------------------------------------
//     createCompany: builder.mutation({
//       query: (companyData) => ({
//         url: "/companies/",
//         method: "POST",
//         body: companyData,
//       }),
//       invalidatesTags: ["Company"],
//     }),

//     // --------------------------------------------------------
//     // 📋 FETCH ALL COMPANIES
//     // --------------------------------------------------------
//     getCompanies: builder.query({
//       query: () => "/companies/",
//       providesTags: ["Company"],
//     }),

//     // --------------------------------------------------------
//     // 🔍 FETCH COMPANY BY ID
//     // --------------------------------------------------------
//     getCompanyById: builder.query({
//       query: (companyId) => `/companies/${companyId}`,
//       providesTags: (result, error, companyId) => [
//         { type: "Company", id: companyId },
//       ],
//     }),

//     // --------------------------------------------------------
//     // ✏️ UPDATE COMPANY
//     // --------------------------------------------------------
//     updateCompany: builder.mutation({
//       query: ({ companyId, ...updateData }) => ({
//         url: `/companies/${companyId}`,
//         method: "PUT",
//         body: updateData,
//       }),
//       invalidatesTags: (result, error, { companyId }) => [
//         { type: "Company", id: companyId },
//         "Company",
//       ],
//     }),

//     // --------------------------------------------------------
//     // ❌ DELETE COMPANY
//     // --------------------------------------------------------
//     deleteCompany: builder.mutation({
//       query: (companyId) => ({
//         url: `/companies/${companyId}`,
//         method: "DELETE",
//       }),
//       invalidatesTags: ["Company"],
//     }),
//   }),
// });

// // ✅ Auto-generated React hooks
// export const {
//   useCreateCompanyMutation,
//   useGetCompaniesQuery,
//   useGetCompanyByIdQuery,
//   useUpdateCompanyMutation,
//   useDeleteCompanyMutation,
// } = companyApi;



import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

export const companyApi = createApi({
  reducerPath: "companyApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include", // include cookies / JWT if needed
  }),
  tagTypes: ["Company"],
  endpoints: (builder) => ({
    // --------------------------------------------------------
    // 🏢 CREATE NEW COMPANY (with FormData for file upload)
    // --------------------------------------------------------
     createCompany: builder.mutation({
      query: (formData) => ({
        url: "/companies/",
        method: "POST",
        body: formData,
        // 👇 VERY IMPORTANT — remove default JSON header
        headers: {},
      }),
      invalidatesTags: ["Company"],
    }),

    // --------------------------------------------------------
    // 📋 FETCH ALL COMPANIES
    // --------------------------------------------------------
    getCompanies: builder.query({
      query: () => "/companies/",
      providesTags: ["Company"],
    }),

    getCompaniesMax: builder.query({
      query: () => "/companies/special/max",
      providesTags: ["Company"],
    }),


    // --------------------------------------------------------
    // 🔍 FETCH COMPANY BY ID
    // --------------------------------------------------------
    getCompanyById: builder.query({
      query: (companyId) => `/companies/${companyId}`,
      providesTags: (result, error, companyId) => [
        { type: "Company", id: companyId },
      ],
    }),

    // --------------------------------------------------------
    // ✏️ UPDATE COMPANY (with optional files)
    // --------------------------------------------------------
    updateCompany: builder.mutation({
      query: ({ companyId, ...updateData }) => {
        const formData = new FormData();
        Object.entries(updateData).forEach(([key, value]) => {
          if (value !== undefined && value !== null) {
            formData.append(key, value);
          }
        });

        return {
          url: `/companies/${companyId}`,
          method: "PUT",
          body: formData,
        };
      },
      invalidatesTags: (result, error, { companyId }) => [
        { type: "Company", id: companyId },
        "Company",
      ],
    }),
    // --------------------------------------------------------
    getCompaniesByFirmQuery: builder.query({
      query: (firmCode) => `/companies/by-firm/${firmCode}`,
      providesTags: ["Company"],
    }),

    // --------------------------------------------------------
    // ❌ DELETE COMPANY
    // --------------------------------------------------------
    deleteCompany: builder.mutation({
      query: (companyId) => ({
        url: `/companies/${companyId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Company"],
    }),
  }),
});

// ✅ Auto-generated React hooks
export const {
  useCreateCompanyMutation,
  useGetCompaniesMaxQuery,
  useGetCompaniesQuery,
  useGetCompanyByIdQuery,
  useUpdateCompanyMutation,
  useGetCompaniesByFirmQueryQuery,
  useDeleteCompanyMutation,
} = companyApi;
