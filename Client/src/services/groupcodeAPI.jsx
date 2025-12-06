import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;

export const groupApi = createApi({
  reducerPath: "groupApi",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: "include",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  tagTypes: ["Group"],
  endpoints: (builder) => ({
    // Create new group
    createGroup: builder.mutation({
      query: (groupData) => ({
        url: "/groups/",
        method: "POST",
        body: groupData,
      }),
      invalidatesTags: ["Group"],
    }),

    // Get all groups
    getGroups: builder.query({
      query: () => "/groups/",
      providesTags: ["Group"],
    }),

    // Get group by ID
    getGroupById: builder.query({
      query: (groupId) => `/groups/${groupId}`,
      providesTags: (result, error, groupId) => [{ type: "Group", id: groupId }],
    }),

    // Update group
    updateGroup: builder.mutation({
      query: ({ groupId, ...updateData }) => ({
        url: `/groups/${groupId}`,
        method: "PUT",
        body: updateData,
      }),
      invalidatesTags: (result, error, { groupId }) => [
        { type: "Group", id: groupId },
        "Group",
      ],
    }),

    // Delete group
    deleteGroup: builder.mutation({
      query: (groupId) => ({
        url: `/groups/${groupId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Group"],
    }),

    // Optional: get max group code
    getGroupsMaxId: builder.query({
      query: () => "/groups/max-id",
      providesTags: ["Group"],
    }),
  }),
});

// ✅ Auto-generated hooks
export const {
  useCreateGroupMutation,
  useGetGroupsQuery,
  useGetGroupByIdQuery,
  useUpdateGroupMutation,
  useDeleteGroupMutation,
  useGetGroupsMaxIdQuery,
} = groupApi;
