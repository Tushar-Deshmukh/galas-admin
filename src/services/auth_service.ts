import axios from "../axios";
import type { APIResponse } from "../types/common";

export type LoginData = {
    email: string,
    password: string
}

export type LoginResponse = {
    email: string,
    token: string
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

const authService = {
    login,
    logout
}

export default authService