import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import UserMenu from "../UserMenu/UserMenu";
import useUserAccessRequest from "../../hooks/useUserAccessRequest";
import useUserRole from "../../hooks/useUserRole";

const Navbar = () => {
    const { user } = useContext(AuthContext);
    const { accessRequest } = useUserAccessRequest();
    const { userRole } = useUserRole();

    const navLinks = (
        <>
            <li>
                <NavLink className="nav-link" to="/">
                    Home
                </NavLink>
            </li>
            <li>
                <NavLink className="nav-link" to="/courses">
                    Courses
                </NavLink>
            </li>
            <li>
                <NavLink className="nav-link" to="/blog">
                    Blog
                </NavLink>
            </li>
            <li>
                <NavLink className="nav-link" to="/studyTour">
                    Study Tour 2025
                </NavLink>
            </li>
        </>
    );
    return (
        <>
            <nav className="navbar md:px-10 lg:px-20">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
                        >
                            {navLinks}
                        </ul>
                    </div>
                    <Link
                        to="/"
                        className="btn btn-ghost p-0 md:px-2 md:text-xl font-Protest-Guerrilla font-normal"
                    >
                        CPIK Computer Club
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="flex gap-5 px-1">{navLinks}</ul>
                </div>
                <div className="navbar-end">
                    {user ? (
                        <div className="flex items-center gap-3">
                            {/* If admin join club is not visible */}
                            {userRole.role !== "user" ? null : (
                                <>
                                    {accessRequest[0] === "member" ? (
                                        <button className="px-2 md:px-4 md:py-2 text-sm md:text-[14px] rounded-full text-white bg-gradient-to-l to-[#029edc] from-[#14305d] hover:cursor-pointer ">
                                            Pending
                                        </button>
                                    ) : (
                                        <Link
                                            to="/clubJoiningForm"
                                            className="px-2 md:px-4 md:py-2 text-sm md:text-[14px] rounded-full text-white bg-gradient-to-l to-[#029edc] from-[#14305d] hover:cursor-pointer "
                                        >
                                            Join Club
                                        </Link>
                                    )}
                                </>
                            )}

                            {/* User Profile And Menu */}
                            <UserMenu />
                        </div>
                    ) : (
                        <Link
                            to="/signIn"
                            className="primary-btn py-1 px-3 rounded-md hover:cursor-pointer"
                        >
                            Sign In
                        </Link>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;
