import { api } from "../lib/interceptor";

export default {
    getProvince: () => api.get("/town/province/all"),
    getDistricts: (province: string) => api.get("/town/districts/all", {
        params: { province: province }
    }),
    getVillage: (province: string, district: string) => api.get("/town/village/all", {
        params: { province: province, district: district }
    }),
}