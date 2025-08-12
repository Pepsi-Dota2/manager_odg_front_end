import { Button, DatePicker, Form, Input } from "antd";
import TextArea from "antd/es/input/TextArea";
import { FilePlus2 } from "lucide-react";
import type React from "react";
import project from "../../../api/project";
import type { IProject, IProjectRequest } from "../../../types/town.type";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import dayjs from 'dayjs';

const OpenProject: React.FC = () => {
    const params = useParams();
    const id = params.id;
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const currentRole = localStorage.getItem("user_role");
    useEffect(() => {
        if (id) {
            (async () => {
                const res = await project.getProjectById(id);
                const proj: IProject = res.data;
                console.log("project", proj)
                form.setFieldsValue({
                    project_name: proj.project_name,
                    created_at: proj.created_at ? dayjs(proj.created_at) : null,
                    start_date: proj.start_date ? dayjs(proj.start_date) : null,
                    end_date: proj.end_date ? dayjs(proj.end_date) : null,
                });
            })();
        }
    }, [id]);
    const handleCreat = async (data: IProjectRequest) => {
        try {
            if (!id) {
                console.error("Missing ID from route params");
                return;
            }
            const formData = new FormData();
            formData.append('project_description', data.project_description);
            formData.append('start_date', data.created_at ? dayjs(data.created_at).format('YYYY-MM-DD') : '');
            formData.append('end_date', data.end_date ? dayjs(data.end_date).format('YYYY-MM-DD') : '');
            if (Array.isArray(data.file_path)) {
                data.file_path.forEach((file: File) => {
                    formData.append('file_path', file);
                });
            }

            const res = await project.creteRequestProject(formData, id);
            if (res && currentRole) {
                if (currentRole === 'sale_admin') {
                    navigate("/admin/sale");
                } else {
                    navigate("/manager/sale");
                }
            }

        } catch (error) {
            throw error
        }
    }
    return (
        <div>
            <Form form={form} onFinish={handleCreat} layout="vertical">
                <Form.Item
                    name="project_name"
                    label="ຊື່ໂຄງການ"
                    rules={[{ required: true, message: 'Please input project_name!' }]}
                >
                    <Input size="large" placeholder="ຊື່ໂຄງການ" />
                </Form.Item>
                <div className="grid grid-cols-2 gap-6 py-10 w-full">
                    <Form.Item
                        name="created_at"
                        label="ວັນທີເລີ່ມ"
                        rules={[{ required: true, message: 'Please input start date!' }]}
                    >
                        <DatePicker size="large" className="w-full" />
                    </Form.Item>
                    <Form.Item
                        name="end_date"
                        label="ວັນທີສີ້ນສຸດ"
                        rules={[{ required: true, message: 'Please input end date!' }]}
                    >
                        <DatePicker size="large" className="w-full" />
                    </Form.Item>
                </div>
                <Form.Item
                    name="project_description"
                    label="ລາຍລະອຽດໂຄງການ"
                    rules={[{ required: true, message: 'Please input end date!' }]}
                >
                    <TextArea rows={4} placeholder="description" />
                </Form.Item>
                <div className="py-2">
                    <Form.Item
                        label="ຮູບພາບ"
                        name="file_path"
                        valuePropName="fileList"
                        getValueFromEvent={(e) => {
                            if (Array.isArray(e)) return e;
                            return e?.target?.files ? Array.from(e.target.files) : [];
                        }}
                    >
                        <Input type="file" multiple />
                    </Form.Item>
                </div>
                <div className="w-full">
                    <Button icon={<FilePlus2 />} className="w-full" size="large" type="primary" htmlType="submit">
                        ສົ່ງຄຳຂໍ
                    </Button>
                </div>
            </Form>
        </div>
    )
}
export default OpenProject;