import type { ColumnsType } from "antd/es/table";
import type { IBoqCreateResponse } from "../../../types/boq.type";


export const columnsAllBoq = (): ColumnsType<IBoqCreateResponse> => [
    // Project-level columns
    {
        title: "ໂຄງການ",
        dataIndex: "project_name",
        key: "project_name",
    },
    {
        title: "ແຂວງ",
        dataIndex: "province_name",
        key: "province_name",
    },
    {
        title: "ເມືອງ",
        dataIndex: "district_name",
        key: "district_name",
    },
    {
        title: "ບ້ານ",
        dataIndex: "village_name",
        key: "village_name",
    },
    {
        title: "ຜູ້ປະສານງານ",
        dataIndex: "coordinator",
        key: "coordinator",
    },
    {
        title: "ເບີໂທ",
        dataIndex: "phone",
        key: "phone",
    },
];
