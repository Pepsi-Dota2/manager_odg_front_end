import { api } from "../lib/interceptor";
import type { IProjectAccApprove, IProjectApprove, IQueryProject } from "../types/town.type";

export default {
    getAllProject: (query?: IQueryProject) =>
        api.get("/projectmanager/all", {
            params: query,
        }),
    getProjectById: (id: string) => api.get(`/projectmanager/project/${id}`),
    getWaitingApprove: () => api.get("/projectmanager/all/wait/approve"),
    createProject: (formdata: FormData) => {
        const config = { headers: { "Content-Type": "multipart/form-data" } };
        return api.post("/projectmanager/create", formdata, config);
    },

    updateProject: (formdata: FormData, id: string) => {
        const config = { headers: { "Content-Type": "multipart/form-data" } };
        return api.put(`/projectmanager/update/${id}`, formdata, config)
    },
    updateStatus: (id: number, status: string) => api.put(`/projectmanager/update/status/${id}`, { status: status }),
    deleteProject: (id: number) => api.delete(`/projectmanager/delete/${id}`),
    creteRequestProject: (formdata: FormData, id: string) => {
        const config = { headers: { "Content-Type": "multipart/form-data" } };
        return api.post(`/projectmanager/open/project/${id}`, formdata, config)
    },
    updateProjectApprove: (id: string, data: IProjectApprove) => api.put(`/projectmanager/approve/project/${id}`, data),
    updateAccountProjectApprove: (id: string, data: IProjectAccApprove) => api.put(`/projectmanager/account/approve/project/${id}`, data)
}