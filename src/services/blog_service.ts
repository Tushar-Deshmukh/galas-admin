import axios from "../axios";
import type { ListBlogResponse } from "../types/blog";
import type { APIResponse } from "../types/common";


const addBlog = async (data: FormData): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            method: "POST",
            url: "/admin/blog/add",
            data: data,
            headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};

const listBlogs = async (params: {
    page?: number,
    perPage?: number
}): Promise<APIResponse<ListBlogResponse>> => {
    try {
        const res = await axios<APIResponse<ListBlogResponse>>({
            method: 'GET',
            url: "/admin/blog/list",
            params
        })

        return res.data;
    } catch (error: any) {
        throw error;
    }
}

const deleteBlog = async (blogId: string): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            method: "DELETE",
            url: `/admin/blog/delete`,
            params: { blogId },
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};

const getBlog = async (slug: string): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            method: "GET",
            url: `/admin/blog/details`,
            params: { slug },
        });
        return res.data
    } catch (error: any) {
        throw error
    }
}

const updateBlog = async (data: FormData, params: {
    slug: string
}): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            method: "PUT",
            url: "/admin/blog/update",
            params,
            data: data,
            headers: { "Content-Type": "multipart/form-data" },
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};

const blogService = {
    addBlog,
    listBlogs,
    deleteBlog,
    getBlog,
    updateBlog
}

export default blogService