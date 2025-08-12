import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideBar from "./Sidebar";
import type React from "react";

const DefaultLayout: React.FC = () => {
    return (
        <div className="bg-white h-screen flex flex-col">
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <SideBar />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 2xl:p-10">
                    <div className="mx-auto max-w-screen-3xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DefaultLayout;
