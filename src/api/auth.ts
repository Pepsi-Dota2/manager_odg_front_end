import type { ILogin } from "../types/auth.type";
import { api } from "../lib/interceptor";

export default {
    login: (data: ILogin) => api.post("/auth/login", data),
    getMe:()=> api.get("/auth/getMe")
}