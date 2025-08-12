import type React from "react";
import { useState } from "react";
import project from "../../../api/project";
import { Table } from "antd";
import { columnsWaitingApprove } from "../column/column";


const WaitingApprovePage: React.FC = () => {
    const [getWating, setGetWaiting] = useState([])
    const fetchWaiting = async () => {
        try {
            const res = await project.getWaitingApprove();
            console.log("resposne waiting", res.data)
            setGetWaiting(res.data)

        } catch (error) {

        }
    }
    useState(() => {
        fetchWaiting();
    })
    const columns = columnsWaitingApprove();
    return (
        <div>
            <Table rowKey="id" columns={columns} dataSource={getWating} />
        </div>
    )
}

export default WaitingApprovePage;