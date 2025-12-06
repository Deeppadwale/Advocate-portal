import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

export const contactApi = createApi({
  reducerPath: "contactApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Contact"],
  endpoints: (builder) => ({

    createContact: builder.mutation({
      query: (contactData) => ({
        url: "/contacts/",
        method: "POST",
        body: contactData,
      }),
      invalidatesTags: ["Contact"],
    }),

    
    getContacts: builder.query({
      query: () => "/contacts/",
      providesTags: ["Contact"],
    }),

     getContactsMaxid: builder.query({
      query: () => "/contacts/last-id",
      providesTags: ["Contact"],
    }),
    


    getContactById: builder.query({
      query: (contactId) => `/contacts/${contactId}`,
      providesTags: (result, error, contactId) => [
        { type: "Contact", id: contactId },
      ],
    }),

  
 
    updateContact: builder.mutation({
      query: ({ contactId, ...updateData }) => ({
        url: `/contacts/${contactId}`,
        method: "PUT",
        body: updateData,
      }),
      invalidatesTags: (result, error, { contactId }) => [
        { type: "Contact", id: contactId },
        "Contact",
      ],
    }),

 
    deleteContact: builder.mutation({
      query: (contactId) => ({
        url: `/contacts/${contactId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contact"],
    }),
  }),
});

// ✅ Auto-generated hooks
export const {
  useCreateContactMutation,
  useGetContactsQuery,
  useGetContactByIdQuery,
  useUpdateContactMutation,
  useGetContactsMaxidQuery,
  useDeleteContactMutation,
} = contactApi;
