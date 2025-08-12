import { Button, Modal, Table } from "antd";
import type React from "react";
import { columnsAllProject } from "../page/sale_admin/column/column";
import { useEffect, useState } from "react";
import type { IProject, IQueryProject } from "../types/town.type";
import project from "../api/project";
import { useNavigate } from "react-router-dom";
import ApproveModal from "./ModalComponent";

const AllProject: React.FC<IQueryProject> = ({ status, approve_status_1 }) => {
    const [data, setData] = useState<IProject[]>([]);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [openApprove, setOpenApprove] = useState(false);
    const [openAccountApprove, setOpenAccountApprove] = useState(false);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [selectedProjectName, setSelectedProjectName] = useState("");
    const [selectedAddress, setSelectedAddress] = useState("");
    const [selectedProvince, setSelectedProvince] = useState("");
    const [selectedAmper, setSelectedAmper] = useState("");
    const [selectedTambon, setSelectedTambon] = useState("");
    const [selectedTelephone, setSelectedTelephone] = useState("");
    const currentRole = localStorage.getItem("user_role") ?? undefined;
    const user = localStorage.getItem("username");

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            await updateStatus(id, newStatus);
            fetchAllProject();
        } catch (error) {
            console.error("Failed to update status", error);
        }
    };

    const handleApprove = async (id: string) => {
        try {
            const body = {
                "approve_status_1": 1,
                "approver_1": user ?? '',
            }
            await project.updateProjectApprove(id, body);
        } catch (error) {
            console.error("Failed to approve", error);
            throw error
        }
    }

    const handleAccountApprove = async (id: string) => {
        try {
            const body = {
                "acc_approve": 1,
                "acc_approver": user ?? '',
                "project_name": selectedProjectName,
                "address": selectedAddress,
                "province": selectedProvince,
                "amper": selectedAmper,
                "tambon": selectedTambon,
                "telephone": selectedTelephone

            }
            await project.updateAccountProjectApprove(id, body)

        } catch (error) {
            console.error("Failed to approve", error);
            throw error
        }
    }

    const updateStatus = async (id: number, status: string) => {
        try {
            return await project.updateStatus(id, status);
        } catch (error) {
            throw error;
        }
    };

    const fetchAllProject = async () => {
        try {
            const res = await project.getAllProject({
                status,
                approve_status_1,
            });
            setData(res.data);
        } catch (error) {
            throw error;
        }
    };

    useEffect(() => {
        fetchAllProject();
    }, [status]);

    const handleDelete = async (id: number) => {
        try {
            const res = await project.deleteProject(id);
            if (res.status === 200) {
                fetchAllProject();
            }
        } catch (error) {
            throw error;
        }
    };

    const handleEdit = async (id: number) => {
        if (currentRole === "sale_admin") {
            navigate(`/admin/sale/update/${id}`);
        } else {
            navigate(`/manager/sale/update/${id}`);
        }
    };

    const columns = columnsAllProject(
        handleEdit,
        (id: number) => {
            setSelectedId(id);
            setOpen(true);
        },
        handleStatusChange,
        navigate,
        currentRole,
        (id: number) => {
            setSelectedId(id);
            setOpenApprove(true);
        },
        (id: number) => {
            setSelectedId(id);
            const project = data.find(item => item.id === id);

            if (project) {
                setSelectedProjectName(project.project_name ?? "");
                setSelectedProvince(project.province ?? "");
                setSelectedAmper(project.district ?? "");
                setSelectedTambon(project.village ?? "");
                setSelectedTelephone(project.phone ?? "");
            } else {
                setSelectedProjectName("");
                setSelectedAddress("");
                setSelectedProvince("");
                setSelectedAmper("");
                setSelectedTambon("");
                setSelectedTelephone("");
            }

            setOpenAccountApprove(true);
        }
    );

    return (
        <div>
            <Table rowKey="id" columns={columns} dataSource={data} onRow={(record) => ({
                onClick: () => {
                    if (currentRole === "service_admin") {
                        navigate(`/service/admin/detail/${record.id}`);
                    }
                },
            })} />
            <Modal
                open={open}
                title="ທ່ານຕອ້ງການທີ່ຈະລົບໂຄງການບໍ"
                onOk={async () => {
                    if (selectedId !== null) {
                        await handleDelete(selectedId);
                    }
                    setOpen(false);
                    setSelectedId(null);
                }}
                onCancel={() => {
                    setOpen(false);
                    setSelectedId(null);
                }}
                okText="ຢືນຢັນກາລົບ"
                cancelText="ຍົກເລີກ"
                centered
                footer={
                    <div className="flex gap-4">
                        <Button
                            className="w-full"
                            onClick={() => {
                                setOpen(false);
                                setSelectedId(null);
                            }}
                        >
                            ຍົກເລີກ
                        </Button>
                        <Button
                            className="w-full"
                            style={{ background: "red", color: "white" }}
                            onClick={async () => {
                                if (selectedId !== null) {
                                    await handleDelete(selectedId);
                                }
                                setOpen(false);
                                setSelectedId(null);
                            }}
                        >
                            ຢືນຢັນການລົບ
                        </Button>
                    </div>
                }

            >
                <p>This action cannot be undone.</p>
            </Modal>

            <ApproveModal
                open={openApprove}
                onCancel={() => {
                    setOpenApprove(false);
                    setSelectedId(null);
                }}
                onApprove={async () => {
                    if (selectedId !== null) {
                        await handleApprove(selectedId.toString());
                    }
                    setOpenApprove(false);
                    setSelectedId(null);
                }}
            />
            <ApproveModal
                open={openAccountApprove}
                onCancel={() => {
                    setOpenAccountApprove(false);
                    setSelectedId(null);
                }}
                onApprove={async () => {
                    if (selectedId !== null) {
                        await handleAccountApprove(selectedId.toString());
                    }
                    setOpenAccountApprove(false);
                    setSelectedId(null);
                }}
            />



        </div>
    );
};

export default AllProject;
