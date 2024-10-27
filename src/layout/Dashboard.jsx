import { useState } from "react";
import DashboardNavbar from "../components/DashboardComponents/DashboardNavbar";
import Drawer from "../components/DashboardComponents/Drawer";
import { Outlet } from "react-router-dom";
import "../pages/Dashboard/Dashboard.css";
import { Toaster } from "react-hot-toast";

const Dashboard = () => {
    const [showDashboard, setShowDashboard] = useState(
        window.innerWidth >= 1024 ? true : false
    );
    console.log(showDashboard);
    return (
        <div className="lg:flex gap-5">
            <aside className={`${showDashboard ? "lg:w-72" : "lg:w-0"}`}>
                <Drawer
                    setShowDashboard={setShowDashboard}
                    showDashboard={showDashboard}
                />
            </aside>
            <main className="flex-1 ">
                <DashboardNavbar
                    setShowDashboard={setShowDashboard}
                    showDashboard={showDashboard}
                />
                <div
                    className={`${
                        showDashboard ? "outlet-container" : "lg:w-[95vw]"
                    } px-5 md:px-10 mt-5 `}
                >
                    <Outlet />
                </div>
            </main>
            <Toaster />
        </div>
    );
};

export default Dashboard;
