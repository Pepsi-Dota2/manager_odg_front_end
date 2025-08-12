import type React from "react";
import { Button, Table } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { CirclePlus } from "lucide-react";
import boq from "../../../api/boq";
import { useEffect, useState } from "react";
import type { IBoqCreateResponse } from "../../../types/boq.type";
import { columnsAllBoq } from "../column/column";

const ProjectDetailBOQPage: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [boqList, setBoqList] = useState<IBoqCreateResponse[]>([]);
    const fetchdata = async (id: string) => {
        try {
            const res = await boq.getBoqProject(id);
            setBoqList(res.data)

        } catch (error) {
            throw error
        }
    }
    console.log('boqList', boqList)
    useEffect(() => {
        fetchdata(id as string)
    }, [])
    const column = columnsAllBoq()
    return (
        <div >
            <div className="flex justify-end pb-4">
                <Button
                    size="large"
                    type="primary"
                    icon={<CirclePlus />}
                    onClick={() => navigate(`/service/admin/create/${id}`)}
                >
                    ເພີ່ມໂປຮເຈັກ
                </Button>
            </div>
            <Table columns={column} dataSource={boqList} />
        </div>
    )
}

export default ProjectDetailBOQPage;