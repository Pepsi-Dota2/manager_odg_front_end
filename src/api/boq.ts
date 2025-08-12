import { api } from "../lib/interceptor";
import type { ICreateBoq } from "../types/boq.type";

export default {
    getWareHouseDestination: () => api.get("/boq/all/warehouse/destination"),
    getMerchantDestination: () => api.get("/boq/all/merchant/destination"),
    getMerchant: (whcode: string) => api.get("/boq/all/merchant", {
        params: { whcode }
    }),
    getWareHouse: () => api.get("/boq/all/warehouse"),
    getProduct: (search?: string) => api.get("/boq/all/product", {
        params: { search }
    }),

    getUnit: (ic_code: string) => api.get(`/boq/all/unit/${ic_code}`),
    getBoqProject: (id: string) => api.get(`/boq/project/${id}`),
    createBoqProject: (data: ICreateBoq) => api.post("/boq/create", data)
}