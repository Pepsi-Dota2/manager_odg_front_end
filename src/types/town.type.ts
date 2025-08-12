export interface IProvince {
    code: string,
    name_1: string
}
export interface IDistricts {
    code: string,
    name_1: string
}
export interface IVillage {
    code: string,
    name_1: string
}

export interface IProject {
    id: number;
    project_name: string;
    province: string;
    province_name: string;
    district: string;
    district_name: string;
    village: string;
    village_name: string;
    coordinator: string;
    phone: string;
    image_url: string | null;
    status: string;
    created_at: string;
    project_description: string;
    start_date: string;
    end_date: string;
    request_status: number;
    approve_status_1: number;
    acc_approve: number;
    p_status: string;
    project_code: string;
}

export interface IProjectRequest {
    project_description: string
    start_date: string
    end_date: string
    file_path: string
    created_at: string
}

export interface IProjectApprove {
    approve_status_1: number,
    approver_1: string,
}

export interface IProjectAccApprove {
    acc_approve: number,
    acc_approver: string,
    project_name: string,
    address: string,
    province: string,
    amper: string,
    tambon: string,
    telephone: string
}

export interface IQueryProject {
    status?: string,
    approve_status_1?: number
}