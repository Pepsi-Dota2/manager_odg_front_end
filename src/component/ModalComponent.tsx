import React from "react";
import { Modal, Button } from "antd";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";

interface ApproveModalProps {
    open: boolean;
    onCancel: () => void;
    onApprove: () => Promise<void> | void;
    title?: string;
    description?: string;
    approveText?: string;
    rejectText?: string;
}

const ApproveModal: React.FC<ApproveModalProps> = ({
    open,
    onCancel,
    onApprove,
    title = "ທ່ານຕ້ອງການດຳເນີນການຢ່າງໃດ?",
    description = "ກະລຸນາກວດສອບຂໍ້ມູນໃຫ້ຖືກຕ້ອງກ່ອນການອະນຸມັດ ຫຼື ປະຕິເສດ.",
    approveText = "ອະນຸມັດ",
    rejectText = "ປະຕິເສດ",
}) => {
    return (
        <Modal
            open={open}
            title={null}
            onCancel={onCancel}
            footer={null}
            centered
        >
            <div className="space-y-4 p-2 text-center">
                <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                <p className="text-gray-600">{description}</p>

                <div className="flex gap-4 justify-center pt-2">
                    <Button
                        className="w-32"
                        style={{
                            backgroundColor: "#ef4444",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        icon={<CloseCircleOutlined />}
                        onClick={onCancel}
                    >
                        {rejectText}
                    </Button>

                    <Button
                        className="w-32"
                        style={{
                            backgroundColor: "#16a34a",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                        icon={<CheckCircleOutlined />}
                        onClick={onApprove}
                    >
                        {approveText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
};

export default ApproveModal;
