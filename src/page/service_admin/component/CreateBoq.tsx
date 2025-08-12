import { Button, DatePicker, Form, Input, message, Select, Table } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import project from "../../../api/project";
import type { IProject } from "../../../types/town.type";
import dayjs from 'dayjs';
import { ProjectBOQHook } from "../../../hook/BoqHook";
import boq from "../../../api/boq";
import type { IBoqDetail, ICreateBoq } from "../../../types/boq.type";
import { DeleteOutlined } from "@ant-design/icons";

const CreateBoqProject: React.FC = () => {
    const [form] = Form.useForm();
    const { id } = useParams();
    const [details, setDetails] = useState<any[]>([]);
    const [itemQty, setItemQty] = useState<string>("");
    const creater = localStorage.getItem("username")

    const {
        warehouses,
        products,
        merchants,
        merchantsDestination,
        units,
        selectedWarehouse,
        setSelectedWarehouse,
        selectedProduct,
        setSelectedProduct,
        selectedMerchant,
        setSelectedMerchant,
        selectedUnit,
        setSelectedUnit,
        loadingMerchants,
        onSearchProduct,
        selectedMerchantDestination,
        setSelectedMerchantDestination
    } = ProjectBOQHook(boq)

    useEffect(() => {
        if (id) {
            (async () => {
                const res = await project.getProjectById(id);
                const proj: IProject = res.data;
                form.setFieldsValue({
                    start_date: proj.start_date ? dayjs(proj.start_date) : null,
                });
            })();
        }
    }, [id]);

    const handleAddItem = () => {
        if (!selectedProduct) {
            message.error('Please select a product');
            return;
        }
        if (!selectedUnit) {
            message.error('Please select a unit');
            return;
        }
        if (!itemQty || Number(itemQty) <= 0) {
            message.error('Please enter a valid quantity');
            return;
        }

        const product = products.find(p => p.code === selectedProduct);
        const unit = units.find(u => u.code === selectedUnit);

        const newItem = {
            item_code: selectedProduct,
            item_name: product?.name_1 ?? "",
            unit_code: selectedUnit,
            unit_name: unit?.name_1 ?? "",
            qty: Number(itemQty),
        };

        setDetails(prev => [...prev, newItem]);
        setSelectedProduct(null);
        setSelectedUnit(null);
        setItemQty("");

        message.success('Item added successfully');
    };

    const handleRemoveItem = (index: number) => {
        setDetails(prev => prev.filter((_, i) => i !== index));
        message.success('Item removed');
    };

    const handleCreate = async (data: any) => {
        try {
            console.log("details state:", details);

            if (!selectedMerchant) {
                message.error('Please select a merchant/project');
                return;
            }
            if (!selectedWarehouse) {
                message.error('Please select a warehouse');
                return;
            }
            if (!creater) {
                message.error('Creator code is required');
                return;
            }
            if (!details || details.length === 0) {
                message.error('Please add at least one item');
                return;
            }

            const body: ICreateBoq = {
                doc_ref: data.doc_ref,
                project_code: selectedMerchantDestination ?? "",
                sale_code: creater ?? "",
                remark: data.remark,
                wh_from: selectedWarehouse,
                location_from: selectedMerchant,
                creator_code: creater,
                details: details.map((item): IBoqDetail => {
                    return {
                        item_code: item.item_code,
                        item_name: item.item_name,
                        unit_code: item.unit_code,
                        qty: Number(item.qty),
                        wh_code: selectedWarehouse,
                        shelf_code: selectedMerchant,
                    };
                }),
            };

            console.log("body to send:", JSON.stringify(body, null, 2));

            const response = await boq.createBoqProject(body);
            console.log("API response:", response);

            message.success('BOQ created successfully');
            form.resetFields();
            setDetails([]);
            setSelectedProduct(null);
            setSelectedUnit('');
            setSelectedMerchant(null);
            setSelectedMerchantDestination(null);
            setSelectedWarehouse(null);
            setItemQty("");

        } catch (error: any) {
            console.error("Full error:", error);
            console.error("Error response:", error.response?.data);
            message.error('Failed to create BOQ');
        }
    };

    const columns = [
        {
            title: 'ລະຫັດສີນຄ້າ',
            dataIndex: 'item_code',
            key: 'item_code',
        },
        {
            title: 'ຊື່ສີນຄ້າ',
            dataIndex: 'item_name',
            key: 'item_name',
        },
        {
            title: 'ໜວ່ຍນັບ',
            dataIndex: 'unit_name',
            key: 'unit_name',
        },
        {
            title: 'ຈຳນວນ',
            dataIndex: 'qty',
            key: 'qty',
        },
        {
            title: 'ການດຳເນີນການ',
            key: 'action',
            render: (_: any, record: any, index: number) => (
                <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemoveItem(index)}
                >
                    ລົບ
                </Button>
            ),
        },
    ];

    return (
        <div>
            <div>
                <Form form={form} onFinish={handleCreate}>
                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="project_code"
                            label="ເລືອກໂຄງການ"
                            rules={[{ required: true, message: "Please select a province!" }]}
                            style={{ marginBottom: 0 }}
                        >
                            <Select
                                showSearch
                                options={merchantsDestination.map(mch => ({ label: mch.name_1, value: mch.code }))}
                                value={selectedMerchantDestination ?? undefined}
                                onChange={setSelectedMerchantDestination}
                                filterOption={(input, option) =>
                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                }
                                placeholder="ເລືອກໂຄງການ"
                                size="large"
                                allowClear
                            />
                        </Form.Item>
                        <Form.Item
                            name="creator_code"
                            label="ຜູ້ປະສານ"
                        >
                            <Input
                                size="large"
                                placeholder="ຜູ້ປະສານ"
                                defaultValue={creater || ""}
                                disabled
                            />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="start_date"
                            label="ວັນທີເລີ່ມ"
                            rules={[{ required: true, message: 'Please input start date!' }]}
                        >
                            <DatePicker size="large" className="w-full" />
                        </Form.Item>
                        <Form.Item
                            name="doc_ref"
                            label="ເອກະສານອ້າງອີງ"
                            rules={[{ required: true, message: "Please select a unit!" }]}
                            style={{ marginBottom: 0 }}
                        >
                            <Input
                                placeholder="ເອກະສານອ້າງອີງ"
                                size="large"
                                allowClear
                            />
                        </Form.Item>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Form.Item
                            name="wh_from"
                            label="ຄັງ"
                            rules={[{ required: true, message: "Please select a warehouse!" }]}
                            style={{ marginBottom: 0 }}
                        >
                            <Select
                                showSearch
                                options={warehouses.map(whs => ({
                                    label: whs.name_1,
                                    value: whs.code,
                                }))}
                                filterOption={(input, option) =>
                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                }
                                onChange={(value) => {
                                    setSelectedWarehouse(value)
                                    form.setFieldsValue({
                                        wh_from: value,
                                        location_from: null
                                    });
                                }}
                                placeholder="ເລືອກຄັງ"
                                size="large"
                                allowClear
                                onClear={() => {
                                    setSelectedWarehouse(null);
                                    form.setFieldsValue({
                                        wh_from: null,
                                        location_from: null
                                    });
                                }}
                            />
                        </Form.Item>

                        <Form.Item
                            name="location_from"
                            label="ທີ່ເກັບ"
                            rules={[{ required: true, message: "Please select a location!" }]}
                            style={{ marginBottom: 0 }}
                        >
                            <Select
                                showSearch
                                options={merchants.map(mch => ({
                                    label: mch.name_1,
                                    value: mch.code
                                }))}
                                value={selectedMerchant}
                                onChange={(value) => {
                                    setSelectedMerchant(value);
                                    form.setFieldsValue({ location_from: value });
                                }}
                                filterOption={(input, option) =>
                                    (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                }
                                placeholder={selectedWarehouse ? "ເລືອກທີ່ເກັບ" : "ເລືອກຄັງກ່ອນ"}
                                size="large"
                                disabled={!selectedWarehouse || loadingMerchants}
                                loading={loadingMerchants}
                                allowClear
                            />
                        </Form.Item>
                    </div>

                    <div className="pt-6">
                        <Form.Item
                            name="remark"
                            label="ໝາຍເຫດ"
                            rules={[{ required: true, message: 'Please input remark!' }]}
                        >
                            <Input.TextArea size="large" placeholder="ໝາຍເຫດ" />
                        </Form.Item>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="text-lg font-medium mb-4">ເພີ່ມສີນຄ້າ</h3>
                        <div className="grid grid-cols-4 gap-4">
                            <div>
                                <label className="block w-full text-sm font-medium mb-2">ສີນຄ້າ</label>
                                <Select
                                    className="w-full"
                                    showSearch
                                    options={products.map(product => ({
                                        label: product.name_1,
                                        value: product.code,
                                    }))}
                                    filterOption={false}
                                    onSearch={onSearchProduct}
                                    placeholder="ເລືອກສີນຄ້າ"
                                    size="large"
                                    allowClear
                                    value={selectedProduct}
                                    onChange={(value) => setSelectedProduct(value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">ໜວ່ຍນັບ</label>
                                <Select
                                    className="w-full"
                                    showSearch
                                    options={units.map(u => ({
                                        label: u.name_1,
                                        value: u.code,
                                    }))}
                                    filterOption={(input, option) =>
                                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                                    }
                                    placeholder="ໜວ່ຍນັບ"
                                    size="large"
                                    allowClear
                                    value={selectedUnit}
                                    onChange={(value) => setSelectedUnit(value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">ຈຳນວນ</label>
                                <Input
                                    className="w-full"
                                    type="number"
                                    placeholder="ຈຳນວນ"
                                    size="large"
                                    allowClear
                                    min={1}
                                    value={itemQty}
                                    onChange={(e) => setItemQty(e.target.value)}
                                />
                            </div>

                            <div className="flex items-end">
                                <Button
                                    size="large"
                                    onClick={handleAddItem}
                                    className="w-full text-white"
                                    type="primary"
                                >
                                    ເພີ່ມສີນຄ້າ
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="py-4">
                        <h3 className="text-lg font-medium mb-4">
                            ລາຍການສີນຄ້າ ({details.length} ລາຍການ)
                        </h3>
                        <Table
                            columns={columns}
                            dataSource={details}
                            rowKey={(record, index) => index?.toString() || '0'}
                            pagination={false}
                            locale={{ emptyText: 'ບໍ່ມີຂໍ້ມູນ' }}
                        />
                    </div>

                    <div className="pt-4 border-t">
                        <Button
                            size="large"
                            htmlType="submit"
                            className="w-full text-white"
                            type="primary"
                            disabled={details.length === 0}
                        >
                            ສ້າງ BOQ ({details.length} ລາຍການ)
                        </Button>
                    </div>
                </Form>
            </div>
        </div>
    )
}

export default CreateBoqProject;