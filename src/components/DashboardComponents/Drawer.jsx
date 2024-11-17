import PropTypes from "prop-types";
import "./DashboardComponents.css";
import { NavLink } from "react-router-dom";
import "./DashboardComponents.css";
import { MdDashboard } from "react-icons/md";
import { MdGroups } from "react-icons/md";
import { MdPersonAddAlt1 } from "react-icons/md";
import { BsFillFilePostFill } from "react-icons/bs";
import useUserRole from "../../hooks/useUserRole";

const Drawer = ({ setShowDashboard, showDashboard }) => {
    const { userRole } = useUserRole();
    return (
        <div
            className={`drawer lg:drawer-open transition-all duration-300 ease-in-out transform ${
                showDashboard ? "lg:translate-x-0" : "lg:-translate-x-full"
            }  lg:w-72 z-20 fixed`}
        >
            <input
                id="my-drawer-2"
                type="checkbox"
                checked={showDashboard}
                onChange={() => setShowDashboard(!showDashboard)}
                className="drawer-toggle"
            />

            <div className="drawer-side scroll-hide">
                <label
                    htmlFor="my-drawer-2"
                    aria-label="close sidebar"
                    className="drawer-overlay"
                ></label>
                <div
                    className={`min-h-full w-72 ${
                        showDashboard ? "lg:w-72" : "lg:w-0"
                    } p-4 bg-[#F8F9FA] shadow-lg `}
                >
                    {/* Sidebar content here */}
                    <div className="flex gap-5 border-b-2 pb-5 ">
                        <img
                            src="https://i.ibb.co.com/7Gxtn93/club-profile.png"
                            className="rounded-lg w-16 h-16 border-2 border-primary"
                            alt=""
                        />
                        <div className="text-[#333333]">
                            <h1 className="text-2xl font-bold tracking-[0.5em]">
                                CPIK
                            </h1>
                            <h2 className="text-xl uppercase font-semibold">
                                Computer Club
                            </h2>
                        </div>
                    </div>
                    <ul className="mt-5 space-y-3 text-[18px] dashboardNavLinks">
                        {userRole.role === "admin" && (
                            <>
                                <li>
                                    <NavLink to={"/dashboard/dashboardHome"}>
                                        <MdDashboard size={22} />
                                        Dashboard
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to={"/dashboard/membersList"}>
                                        <MdGroups size={22} />
                                        Members List
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink to={"/dashboard/joinRequests"}>
                                        <MdPersonAddAlt1 size={22} />
                                        Join Request
                                    </NavLink>
                                </li>
                            </>
                        )}
                        {userRole.role !== "admin" && (
                            <>
                                <li>
                                    <NavLink to={"/dashboard/myBlogs"}>
                                        <BsFillFilePostFill size={22} />
                                        Blogs
                                    </NavLink>
                                </li>
                            </>
                        )}
                        {userRole.role === "admin" && (
                            <>
                                <li>
                                    <NavLink to={"/dashboard/allBlogs"}>
                                        <BsFillFilePostFill size={22} />
                                        Blogs
                                    </NavLink>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Drawer;
Drawer.propTypes = {
    showDashboard: PropTypes.bool,
    setShowDashboard: PropTypes.func,
};
