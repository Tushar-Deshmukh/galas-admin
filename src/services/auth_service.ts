import axios from "../axios";
import type { APIResponse } from "../types/common";

export type LoginData = {
    email: string,
    password: string
}

export type LoginResponse = {
    email: string,
}

const login = async (data: LoginData): Promise<APIResponse<LoginResponse>> => {
    try {
        const res = await axios<APIResponse<LoginResponse>>({
            url: "/admin/login",
            method: "POST",
            data: data,
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};


const logout = async (): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            url: "/admin/logout",
            method: "POST",
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};

const refreshToken = async (): Promise<APIResponse> => {
    try {
        console.log("Refreshing token...");
        const res = await axios<APIResponse>({
            url: "/admin/refresh/token",
            method: "POST",
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
};

const userProfile = async (): Promise<APIResponse<LoginResponse>> => {
    try {
        const res = await axios<APIResponse<LoginResponse>>({
            url: "/admin/profile",
            method: "GET",
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
}

const adminSession = async (): Promise<APIResponse> => {
    try {
        const res = await axios<APIResponse>({
            url: "/admin/session",
            method: "GET",
        });

        return res.data;
    } catch (error: any) {
        throw error;
    }
}

const authService = {
    login,
    logout,
    refreshToken,
    userProfile,
    adminSession
}

export default authService