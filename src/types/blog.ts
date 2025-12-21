import type  Pagination  from "./common";

export interface ListBlog {
    _id: string;
    title: string;
    slug: string;
    description: string;
    tags: string[];
    imageUrl: string;
    published: boolean;
    author: string;
    createdAt: string;
    updatedAt: string;
    status: 'published' | 'draft',
    publishedAt?:string
}

export interface ListBlogResponse {
    records: ListBlog[],
    pagination: Pagination
}