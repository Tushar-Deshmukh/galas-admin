import type { LazyExoticComponent, ComponentType } from "react";
import { lazy } from 'react'
import AuthLayout from "./layouts/Auth/Index";
import DahsboardLayout from "./layouts/Dashboard/Index";

export type AppRoute = {
    exact: boolean;
    path: string;
    layout: ComponentType<any>;
    component: LazyExoticComponent<ComponentType<any>>;
    guard?: boolean
};

const routes: AppRoute[] = [
    {
        exact: true,
        path: "/",
        layout: AuthLayout,
        guard: false,
        component: lazy(() => import("./pages/Auth/Login"))
    },

    {
        exact: true,
        path: "/dashboard",
        layout: DahsboardLayout,
        guard: true,
        component: lazy(() => import("./pages/Dashboard/Index"))
    },

    {
        exact: true,
        path: "/blog",
        layout: DahsboardLayout,
        guard: true,
        component: lazy(() => import("./pages/Blog/Index"))
    },

    {
        exact: true,
        path: "/blog/add",
        layout: DahsboardLayout,
        guard: true,
        component: lazy(() => import("./pages/Blog/AddBlog"))
    },

    {
        exact: true,
        path: "/blog/view/:slug",
        layout: DahsboardLayout,
        guard: true,
        component: lazy(() => import("./pages/Blog/BlogDetails"))
    }
]

export default routes;