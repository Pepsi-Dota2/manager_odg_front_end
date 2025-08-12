import type { ColumnsType } from "antd/es/table";
import type { IProject } from "../../../types/town.type";
import { Button, Image, Select, Tag } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

const projectStatusOptions = [
    { label: "ລໍຖ້າດຳເນີນ", value: "WAITING" },
    { label: "ຂັ້ນຕອນສະເໜີຂາຍ", value: "SALES_STAGE" },
    { label: "ຂັ້ນຕອນການເຮັດສັນຍາ", value: "CONTRACT_STAGE" },
    { label: "ຂັ້ນຕອນດຳເນີນໂຄງການ", value: "EXECUTION_STAGE" },
];


export const columnsAllProject = (
    onEdit: (id: number) => void,
    onDelete: (id: number) => void,
    onStatusChange?: (id: number, newStatus: string) => void,
    navigate?: (path: string) => void,
    role?: string,
    onApprove?: (id: number) => void,
    onAccountApprove?: (id: number) => void,
): ColumnsType<IProject> => [
        {
            title: "Image",
            key: "image_url",
            render: (_: any, record: IProject) => {
                const BASE_URL = "http://localhost:3500";
                return (
                    <Image
                        crossOrigin="anonymous"
                        className="z-99999"
                        src={
                            record.image_url
                                ? `${BASE_URL}${record.image_url}`
                                : "/src/assets/country/english.jpg"
                        }
                        alt="product"
                        width={40}
                        height={40}
                        style={{ objectFit: "cover" }}
                    />
                );
            },
        },
        {
            title: 'ຊື່ໂຄງການ',
            dataIndex: 'project_name',
            key: 'project_name',
        },
        {
            title: 'ບ້ານ',
            dataIndex: 'village_name',
            key: 'village_name',
        },
        {
            title: 'ເມືອງ',
            dataIndex: 'district_name',
            key: 'district_name',
        },
        {
            title: 'ແຂວງ',
            dataIndex: 'province_name',
            key: 'province_name',
        },
        {
            title: 'ຜູ້ປະສານ',
            dataIndex: 'coordinator',
            key: 'coordinator',
        },
        {
            title: 'ເບີໂທ',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: "ສະຖານະ",
            dataIndex: "status",
            key: "status",
            render: (value, record) => (
                <Select
                    value={value}
                    style={{ width: 180 }}
                    options={projectStatusOptions}
                    onChange={(newValue) => {
                        if (onStatusChange) onStatusChange(record.id, newValue);
                    }}
                    disabled={record.request_status === 1}
                />
            ),
        },
        {
            title: "Action",
            key: "action",
            render: (_: unknown, record: IProject) => {
                const { status } = record;

                if (status === "ລໍຖ້າດຳເນີນ") {
                    return (
                        <div style={{ display: "flex", gap: 8 }}>
                            <EditOutlined
                                style={{ color: "blue" }}
                                onClick={() => onEdit(record.id)}
                            />
                            <DeleteOutlined
                                style={{ color: "red" }}
                                onClick={() => onDelete(record.id)}
                            />
                        </div>
                    );
                }
                if (status === "ຂັ້ນຕອນດຳເນີນໂຄງການ") {
                    if (record.request_status === 1) {
                        return (
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                {record.approve_status_1 === 1 ? (
                                    <>
                                        {record.acc_approve === 1 ? (
                                            <span className="text-green-600">✅ ອະນຸມັດສຳເລັດ</span>
                                        ) : (
                                            <>
                                                <span className="text-yellow-600">⏳ ລໍຖ້າບັນຊີດຳເນີນການ</span>
                                                {role === "account_admin" && (
                                                    <Button
                                                        style={{ background: 'green', color: 'white' }}
                                                        onClick={() => {
                                                            if (onAccountApprove) onAccountApprove(record.id);
                                                        }}
                                                    >
                                                        ອະນຸມັດໂຄງການ
                                                    </Button>
                                                )}
                                            </>
                                        )}
                                    </>

                                ) : (
                                    <>
                                        <span className="text-red-600">ລໍຖ້າອະນຸມັດໂຄງການ</span>
                                        {role === "sale_manager" && (
                                            <Button
                                                style={{ background: 'green', color: 'white' }}
                                                onClick={() => {
                                                    if (onApprove) onApprove(record.id);
                                                }}
                                            >
                                                <h1>ອະນຸມັດ</h1>
                                            </Button>
                                        )}
                                    </>
                                )}
                            </div>
                        );
                    }



                    if (navigate) {
                        const basePath =
                            role === "sale_admin"
                                ? "/admin/sale"
                                : role === "sale_manager"
                                    ? "/manager/sale"
                                    : role === "account_admin"
                                        ? "/account/admin"
                                        : "";
                        return (
                            <div style={{ display: "flex", gap: 8 }}>
                                <span
                                    style={{ color: "#1677ff", cursor: "pointer" }}
                                    onClick={() => navigate(`${basePath}/create/project/${record.id}`)}
                                >
                                    📁 ເອກະສານ
                                </span>
                            </div>
                        );
                    }
                }

                return null;
            }
        }

    ];


export const columnsWaitingApprove = (): ColumnsType<IProject> => [
    {
        title: "Image",
        key: "image_url",
        render: (_: any, record: IProject) => {
            const BASE_URL = "http://localhost:3500";
            return (
                <Image
                    crossOrigin="anonymous"
                    className="z-99999"
                    src={
                        record.image_url
                            ? `${BASE_URL}${record.image_url}`
                            : "/src/assets/country/english.jpg"
                    }
                    alt="product"
                    width={40}
                    height={40}
                    style={{ objectFit: "cover" }}
                />
            );
        },
    },
    {
        title: 'ຊື່ໂຄງການ',
        dataIndex: 'project_name',
        key: 'project_name',
    },
    {
        title: 'ບ້ານ',
        dataIndex: 'village_name',
        key: 'village_name',
    },
    {
        title: 'ເມືອງ',
        dataIndex: 'district_name',
        key: 'district_name',
    },
    {
        title: 'ແຂວງ',
        dataIndex: 'province_name',
        key: 'province_name',
    },
    {
        title: 'ຜູ້ປະສານ',
        dataIndex: 'coordinator',
        key: 'coordinator',
    },
    {
        title: 'ເບີໂທ',
        dataIndex: 'phone',
        key: 'phone',
    },
    {
        title: "ສະຖານະ",
        dataIndex: "p_status",
        key: "p_status",
        render: (text: string) => {
            let color = "default";

            if (text === "ລໍຖ້າອະນຸມັດ") {
                color = "orange";
            } else if (text === "ລໍຖ້າບັນຊີດຳເນີນການ") {
                color = "blue";
            } else if (text === "ອະນຸມັດແລ້ວ") {
                color = "green";
            } else {
                color = "red";
            }

            return <Tag color={color}>{text}</Tag>;
        }
    },


];