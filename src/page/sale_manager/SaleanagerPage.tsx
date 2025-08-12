import { Button, DatePicker, Input, Select, Steps } from "antd";
import React, { useState } from "react";
import town from "../../api/town";
import { CirclePlus, CloudDownload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ProjectHook } from "../../hook/ProjectHook";
import AllProject from "../../component/AllProject";

const steps = [
    { title: 'ທັງໝັດ', content: <AllProject /> },
    { title: 'ລໍຖ້າດຳເນີນ', content: <AllProject status="ລໍຖ້າດຳເນີນ" /> },
    { title: 'ຂັ້ນຕອນສະເໜີຂາຍ', content: <AllProject status="ຂັ້ນຕອນສະເໜີຂາຍ" /> },
    { title: 'ຂັ້ນຕອນການເຮັດສັນຍາ', content: <AllProject status="ຂັ້ນຕອນການເຮັດສັນຍາ" /> },
    { title: 'ຂັ້ນຕອນດຳເນີນໂຄງການ', content: <AllProject status="ຂັ້ນຕອນດຳເນີນໂຄງການ" /> },
];

const HomeSaleManagerPage: React.FC = () => {
    const navigate = useNavigate();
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
                <Button
                    size="large"
                    type="primary"
                    icon={<CirclePlus />}
                    onClick={() => navigate('/manager/sale/create')}
                >
                    ເພີ່ມໂປຮເຈັກ
                </Button>
            </div>

            <div className="my-6">{steps[current].content}</div>
        </>
    );
};

export default HomeSaleManagerPage;
