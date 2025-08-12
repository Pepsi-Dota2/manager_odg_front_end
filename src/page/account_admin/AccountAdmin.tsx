
import { Button, DatePicker, Input, Select, Steps } from "antd";
import React, { useState } from "react";
import town from "../../api/town";
import { CloudDownload } from "lucide-react";
import AllProject from "../../component/AllProject";
import { ProjectHook } from "../../hook/ProjectHook";

const steps = [
    { title: 'ທັງໝັດ', content: <AllProject approve_status_1={1} /> },
];

const AccountAdminPage: React.FC = () => {
    const [current, setCurrent] = useState(0);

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

    const items = steps.map((item, index) => ({
        key: index,
        title: item.title,
    }));

    return (
        <>
            <Steps current={current} items={items} onChange={setCurrent} />

            <div className="grid grid-cols-4 gap-6 py-10">
                <Select
                    options={provinces.map(pr => ({ label: pr.name_1, value: pr.code }))}
                    value={selectedProvince ?? undefined}
                    onChange={(value) => setSelectedProvince(value ?? null)}
                    placeholder="ແຂວງ"
                    size="large"
                    allowClear
                />
                <Select
                    options={districts.map(dt => ({ label: dt.name_1, value: dt.code }))}
                    value={selectedDistrict ?? undefined}
                    onChange={(value) => setSelectedDistrict(value ?? null)}
                    placeholder="ເມືອງ"
                    size="large"
                    disabled={!selectedProvince}
                    allowClear
                />
                <Select
                    options={villages.map(vl => ({ label: vl.name_1, value: vl.code }))}
                    value={selectedVillage ?? undefined}
                    onChange={(value) => setSelectedVillage(value ?? null)}
                    placeholder="ບ້ານ"
                    size="large"
                    disabled={!selectedDistrict}
                    allowClear
                />
                <Input.Search size="large" />
                <DatePicker size="large" />
                <DatePicker size="large" />
                <Button
                    size="large"
                    style={{ backgroundColor: '#1D6F42', color: 'white', borderColor: 'green' }}
                    type="default"
                    icon={<CloudDownload />}
                >
                    ສົ່ງອອກ Excel
                </Button>
            </div>

            <div className="my-6">{steps[current].content}</div>
        </>
    );
};

export default AccountAdminPage;
