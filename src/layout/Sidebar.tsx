import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { Button, Divider, Menu } from 'antd';
import { FileCheck2, FileText, FolderDot, LogOut, User } from 'lucide-react';
import { TOKEN_KEY } from '../lib/interceptor';
import auth from '../api/auth';
import type { IGetMe, ILogin } from '../types/auth.type';
type MenuItem = Required<MenuProps>['items'][number];
const adminItems: MenuItem[] = [
    {
        key: '/admin/sale',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },
    {
        key: '/admin/sale/approve',
        label: 'ລາຍການຂໍອະນຸມັດ',
        icon: <FileCheck2 />,
    },
    {
        key: '/admin/sale/contract',
        label: 'Contract',
        icon: <FileText />,
    },
];

const managerItems: MenuItem[] = [
    {
        key: '/manager/sale',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },
    {
        key: '/manager/sale/approve',
        label: 'ລາຍການຂໍອະນຸມັດ',
        icon: <FileCheck2 />,
    },

];
const accountItems: MenuItem[] = [
    {
        key: '/account/admin',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },

];
const serviceAdminItems: MenuItem[] = [
    {
        key: '/service/admin',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },

];
const serviceManagerItems: MenuItem[] = [
    {
        key: '/service/manager',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },

];
const topManagerItems: MenuItem[] = [
    {
        key: '/top/manager',
        label: 'ໂຄງການ',
        icon: <FolderDot />,
    },

];

const SideBar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const role = localStorage.getItem("user_role");
    const [user, setUser] = useState<IGetMe>();
    const fetchUse = async () => {
        try {
            const res = await auth.getMe();
            const user = res.data.username;
            localStorage.setItem("username", user)
            setUser(res.data)
        } catch (error) {
            throw error
        }
    }
    useEffect(() => {
        fetchUse()
    }, [])

    const onClick: MenuProps['onClick'] = (e) => {
        navigate(e.key);
    };

    const handleLogout = () => {
        localStorage.removeItem("user_role");
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem("username")
        navigate('/login');
    };

    let items;

    if (role === 'sale_admin') {
        items = adminItems;
    } else if (role === 'account_admin') {
        items = accountItems;
    } else if (role === 'service_admin') {
        items = serviceAdminItems;
    } else if (role === '/service/manager') {
        items = serviceManagerItems
    } else if (role === '/top/manager') {
        items = topManagerItems
    } else {
        items = managerItems;
    }


    return (
        <div className="bg-blue-950 w-70 text-white min-h-min flex flex-col justify-between">
            <div className="p-4">
                <Menu
                    onClick={onClick}
                    selectedKeys={[location.pathname]}
                    mode="inline"
                    style={{
                        background: 'transparent',
                        borderRight: 'none',
                        color: 'white',
                    }}
                    theme="dark"
                    items={items}
                />
            </div>
            <div className="p-4">
                <Divider style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
                <div className="py-4 flex items-center gap-2">
                    <User /> <h1 className="text-sm">Welcome</h1> <span>{user?.username ?? 'Guest User'}</span>
                </div>
                <div className="py-2 flex gap-2 text-sm">
                    <h1>Role:</h1> <span>{user?.role ?? '-'}</span>
                </div>
                <Button
                    type="primary"
                    danger
                    icon={<LogOut />}
                    onClick={handleLogout}
                    block
                >
                    Logout
                </Button>
            </div>
        </div>

    );
};

export default SideBar;