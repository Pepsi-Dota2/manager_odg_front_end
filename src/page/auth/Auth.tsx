import { KeyOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Form, Input } from "antd";
import type React from "react";
import { useNavigate } from "react-router-dom";
import auth from "../../api/auth";
import type { ILogin } from "../../types/auth.type";
import logo from "../../assets/logoOdien.jpeg";
import { TOKEN_KEY } from "../../lib/interceptor";

const Auth: React.FC = () => {
    const navigate = useNavigate();

    const handleLogin = async (data: ILogin) => {
        try {
            const body = {
                "username": data.username,
                "password_hash": data.password_hash
            }
            const response = await auth.login(body);
            const saveToken = response?.data?.token;
            const role = response?.data?.user?.role;
            if (saveToken) {
                localStorage.setItem(TOKEN_KEY, saveToken);
                localStorage.setItem("user_role", role);
                if (role === "sale_manager") {
                    navigate("/manager/sale");
                }
                else if (role === "sale_admin") {
                    navigate("/admin/sale");
                }
                else if (role === "account_admin") {
                    navigate("/account/admin");
                }
                else if (role === "service_admin") {
                    navigate("/service/admin");
                }
                else if (role === "service_manager") {
                    navigate("/service/manager");
                } else if (role === 'service_manager') {
                    navigate("/service/manager");
                } else if (role === 'top_manager') {
                    navigate("/top/manager");
                } else {
                    localStorage.removeItem(TOKEN_KEY);
                    localStorage.removeItem("user_role");
                    console.warn("Unknown role:", role);
                    navigate("/unauthorized");
                }
            } else {
                console.error("Token not found in response");
            }
        } catch (error: any) {
            return error.message
        }
    }

    return (
        <div className="grid min-h-screen grid-cols-2">
            <div>
                <img className="w-full h-full object-cover" src="https://static.vecteezy.com/system/resources/previews/023/177/445/non_2x/mall-logo-is-marketing-shopping-sales-business-and-company-logo-on-white-background-illustration-vector.jpg" alt="" />
            </div>
            <Form
                className="flex items-center justify-center bg-blue-900"
                name="login"
                onFinish={handleLogin}
                initialValues={{ remember: true }}
                autoComplete="off"
            >
                <div className="p-20 flex flex-col justify-center w-full">
                    <div className="flex justify-center">
                        <img src={logo} alt="logo" width={200} />
                    </div>
                    <div className="text-center text-4xl font-bold py-10 text-white">
                        Login
                    </div>

                    <div >
                        <Form.Item
                            name="username"
                            rules={[{ required: true, message: 'Please input your username!' }]}
                        >
                            <Input size="large" placeholder="Username" prefix={<UserOutlined />} />
                        </Form.Item>
                    </div>
                    <div>
                        <Form.Item
                            name="password_hash"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password size="large" placeholder="Password" prefix={<KeyOutlined />} />
                        </Form.Item>
                    </div>
                    <div className="py-5">
                        <Button type="primary" htmlType="submit" block>
                            Login
                        </Button>
                    </div>
                </div>
            </Form>

        </div>
    );
}

export default Auth