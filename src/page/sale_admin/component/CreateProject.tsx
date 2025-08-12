import { Button, Form, Input, Select, Upload } from "antd";
import type React from "react";
import { ProjectHook } from "../../../hook/ProjectHook";
import town from "../../../api/town";
import { useEffect, useState } from "react";
import project from "../../../api/project";
import type { IProject } from "../../../types/town.type";
import { useNavigate, useParams } from "react-router-dom";

const CreateProject: React.FC = () => {
    const [isEdit, setIsEdit] = useState(false);
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { id } = useParams();
    const {
        provinces,
        districts,
        villages,
        selectedProvince,
        setSelectedProvince,
        selectedDistrict,
        setSelectedDistrict,
        selectedVillage,
        setSelectedVillage,
    } = ProjectHook(town);

    const handleCreate = async (data: IProject) => {
        try {
            const formData = new FormData();
            formData.append('project_name', data.project_name);
            formData.append('province', data.province);
            formData.append('district', data.district);
            formData.append('village', data.village);
            formData.append('coordinator', data.coordinator);
            formData.append('phone', data.phone);
            formData.append('status', data.status || '');
            if (data.image_url && typeof data.image_url === 'object' && 'name' in data.image_url) {
                formData.append('image_url', data.image_url as File);
            }
            if (isEdit && id) {
                const res = await project.updateProject(formData, id);
                if (res) {
                    navigate("/admin/sale");
                }
            }
            else {
                const res = await project.createProject(formData);
                if (res) {
                    navigate("/admin/sale");
                }
            }
        } catch (error) {
            console.error("Error creating project:", error);
            throw error;
        }
    };

    useEffect(() => {
        if (id) {
            setIsEdit(true);
            (async () => {
                const res = await project.getProjectById(id);
                const proj = res.data;
                console.log("project", proj)
                form.setFieldsValue({
                    project_name: proj.project_name,
                    province: proj.province,
                    district: proj.district,
                    village: proj.village,
                    coordinator: proj.coordinator,
                    phone: proj.phone,
                });

                setSelectedProvince(proj.province);
                setSelectedDistrict(proj.district);
                setSelectedVillage(proj.village);
            })();
        }
    }, [id]);

    return (
        <div>
            <Form form={form} onFinish={handleCreate} layout="vertical">
                <Form.Item
                    name="project_name"
                    label="ຊື່ໂຄງການ"
                    rules={[{ required: true, message: 'Please input project_name!' }]}
                >
                    <Input size="large" placeholder="ຊື່ໂຄງການ" />
                </Form.Item>
                <div className="grid grid-cols-3 gap-6">
                    <Form.Item
                        name="province"
                        label="ຊື່ແຂວງ"
                        rules={[{ required: true, message: "Please select a province!" }]}
                        style={{ marginBottom: 0 }}
                    >
                        <Select

                            options={provinces.map(pr => ({ label: pr.name_1, value: pr.code }))}
                            value={selectedProvince ?? undefined}
                            onChange={(val) => {
                                setSelectedProvince(val);
                                setSelectedDistrict(null);
                                setSelectedVillage(null);
                                form.setFieldsValue({ district: undefined, village: undefined });
                            }}
                            placeholder="ແຂວງ"
                            size="large"
                            allowClear
                        />
                    </Form.Item>
                    <Form.Item
                        name="district"
                        label="ຊື່ເມືອງ"
                        rules={[{ required: true, message: "Please select a district!" }]}
                        style={{ marginBottom: 0 }}
                    >
                        <Select
                            options={districts.map(dt => ({ label: dt.name_1, value: dt.code }))}
                            value={selectedDistrict ?? undefined}
                            onChange={(val) => {
                                setSelectedDistrict(val);
                                setSelectedVillage(null);
                                form.setFieldsValue({ village: undefined });
                            }}
                            placeholder="ເມືອງ"
                            size="large"
                            disabled={!selectedProvince}
                            allowClear
                        />
                    </Form.Item>
                    <Form.Item
                        name="village"
                        label="ຊື່ບ້ານ"
                        rules={[{ required: true, message: "Please select a village!" }]}
                        style={{ marginBottom: 0 }}
                    >
                        <Select
                            options={villages.map(vl => ({ label: vl.name_1, value: vl.code }))}
                            value={selectedVillage ?? undefined}
                            onChange={(val) => setSelectedVillage(val)}
                            placeholder="ບ້ານ"
                            size="large"
                            allowClear
                        />
                    </Form.Item>

                </div>
                <div className="grid grid-cols-2 gap-6 py-4">
                    <Form.Item
                        name="coordinator"
                        label="ຜູ້ປະສານ"
                        rules={[{ required: true, message: 'Please input project_name!' }]}
                    >
                        <Input size="large" placeholder="ຜູ້ປະສານ" />
                    </Form.Item>
                    <Form.Item
                        name="phone"
                        label="ເບີໂທ"
                        rules={[{ required: true, message: 'Please input project_name!' }]}
                    >
                        <Input size="large" placeholder="ເບີໂທ" />
                    </Form.Item>
                </div>
                <div className="py-2">
                    <Form.Item
                        label="ຮູບພາບ"
                        name="image_url"
                        valuePropName="file"
                        getValueFromEvent={(e) => {
                            if (Array.isArray(e)) return e;
                            return e?.target?.files?.[0];
                        }}
                    >
                        <Input type="file" />
                    </Form.Item>
                </div>

                <div className="w-full">
                    <Button className="w-full" size="large" type="primary" htmlType="submit">
                        {isEdit ? "ແກ້ໄຂໂປຮເຈັກ" : "ເພີ່ມໂປຮເຈັກ"}
                    </Button>
                </div>
            </Form>

        </div>
    )
}

export default CreateProject;