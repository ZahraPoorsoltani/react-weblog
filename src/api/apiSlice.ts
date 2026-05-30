import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { IUser,IBlog } from "../types/IBlog";
import { createEntityAdapter } from "@reduxjs/toolkit";
import type { EntityState } from '@reduxjs/toolkit';


const userAdaptor = createEntityAdapter<IUser>();

type UserListState = EntityState<IUser, string>; 

// تگ‌ها را اینجا دقیقاً بنویسید
const tagTypes = ['User','Blog'] as const; 

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://127.0.0.1:9000' }),
    tagTypes: tagTypes, // استفاده از تگ‌های تعریف شده
    endpoints: (builder) => ({
        // --- Blogs Endpoints ---
        getBlogs: builder.query<IBlog[], void>({ // Type assertion اضافه شده برای وضوح
            query: () => '/blogs',
            // اصلاح شده: استفاده از type: 'Blog' در همه جا
            providesTags: (result) => {                                
                const res = result
                    ? [
                        { type: 'Blog' as const, id: 'LIST' as const }, // این تگ کلی برای لیست است
                        ...result.map(({ id }: IBlog) => ({ type: 'Blog' as const, id: String(id) as const })), // تگ برای هر بلاگ
                    ]
                    : [{ type: 'Blog' as const, id: 'LIST' }]
                return res;
            },
        }),
        
        getBlog: builder.query<IBlog, string>({ // Type assertion اضافه شده
            query: (blogId) => `/blogs/${blogId}`,
            // اصلاح شده: استفاده از type: 'Blog'
            providesTags: (result, error, blogId) => [{ type: 'Blog', id: String(blogId) }]
        }),

        addNewBlog: builder.mutation<IBlog, IBlog>({ // Type assertion اضافه شده
            query: (initialBlog) => ({
                url: '/blogs',
                method: 'POST',
                body: initialBlog,
            }),
            // اصلاح شده: استفاده از type: 'Blog'
            invalidatesTags: (result, error, initialBlog) => [
                { type: 'Blog', id: 'LIST' }, // invalid کردن تگ کلی لیست
                // اگر نتیجه (result) شامل id باشد، از آن استفاده کن، در غیر اینصورت از initialBlog.id
                { type: 'Blog', id: result?.id ? String(result.id) : String(initialBlog.id) }, 
            ],
        }),

        editBlog : builder.mutation<IBlog, IBlog>({ // Type assertion اضافه شده
            query: (edittedBlog) => ({
                url: `/blogs/${edittedBlog.id}`,
                method: 'PUT',
                body: edittedBlog,
            }),
            // اصلاح شده: استفاده از type: 'Blog'
            invalidatesTags: (result, error, edittedBlog) => [
                { type: 'Blog', id: String(edittedBlog.id) }, // invalid کردن تگ بلاگ خاص ویرایش شده
                { type: 'Blog', id: 'LIST' }, // اضافه شده: invalid کردن لیست هم برای اطمینان
            ],
        }),

        deleteBlog: builder.mutation<void, string>({ // Type assertion اضافه شده
            query: (blogId) => ({
                url: `/blogs/${blogId}`,
                method: "DELETE",
            }),
            // اصلاح شده: استفاده از type: 'Blog' در هر دو
            invalidatesTags: (result, error, blogId) => [
                { type: 'Blog', id: 'LIST' }, // invalid کردن تگ کلی لیست
            ],
        }),

        // --- Users Endpoints ---
        getUsers: builder.query<UserListState, void>({
            query: () => '/users',
            transformResponse: (responseData: IUser[]) => {
                return userAdaptor.setAll(userAdaptor.getInitialState(), responseData);
            },
            // اصلاح شده: استفاده از type: 'User' (که قبلاً درست بود)
            providesTags: (result: UserListState | undefined = userAdaptor.getInitialState()) => {
                const ids = result.ids;
                return [
                    { type: 'User' as const, id: 'LIST' as const}, 
                    ...ids.map((id) => ({ type: 'User'as const, id: String(id) })),
                ];
            },
        }),

        deleteUser: builder.mutation<void, string>({
            query: (id) => ({
                url: `/users/${id}`,
                method: 'DELETE',
            }),
            // اصلاح شده: استفاده از type: 'User' (که قبلاً درست بود)
            invalidatesTags: (result, error, id) => [
                { type: 'User', id: 'LIST' },
                { type: 'User', id: String(id) },
            ],
        }),

        addUser: builder.mutation<IUser, string>({ // Type assertion اضافه شده
            query: (fullname) => ({ // تغییر نام پارامتر برای وضوح
                url: '/users',
                method: 'POST',
                body: {id:"", fullname:fullname},
            }),
            // اصلاح شده: استفاده از type: 'User' (که قبلاً درست بود)
            invalidatesTags: (result, error, fullname) => [
                { type: 'User', id: 'LIST' },
                // اضافه کردن تگ برای یوزر جدید، اگر result شامل id باشد
                { type: 'User', id: result?.id ? String(result.id) : undefined }, 
            ],
        })
    })
});

export const {
    useGetBlogsQuery,
    useGetBlogQuery,
    useAddNewBlogMutation,
    useEditBlogMutation,
    useDeleteBlogMutation,
    useGetUsersQuery,
    useDeleteUserMutation,
    useAddUserMutation
} = apiSlice;
