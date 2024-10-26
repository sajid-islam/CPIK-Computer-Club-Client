import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import { IoIosLogOut } from "react-icons/io";
import { Link } from "react-router-dom";
import useUserRole from "../../hooks/useUserRole";
import { DataContext } from "../../context/DataProvider";

const UserMenu = () => {
    const { user, logOut } = useContext(AuthContext);
    const { userProfileImage } = useContext(DataContext);
    const { userRole } = useUserRole();
    return (
        <div className="dropdown dropdown-end">
            <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
            >
                <div className="w-10 rounded-full">
                    <img
                        alt="Tailwind CSS Navbar component"
                        src={
                            userProfileImage
                                ? userProfileImage
                                : user.photoURL
                                ? user.photoURL
                                : "https://i.postimg.cc/7LrfQXdQ/user.png"
                        }
                    />
                </div>
            </div>
            <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
            >
                <div className="text-center py-3 border-b-2">
                    <p>{user.displayName}</p>
                    <p>{user.email}</p>
                </div>
                <li className="mt-3">
                    <Link to="/profile" className="justify-between">
                        Profile
                    </Link>
                </li>
                {(userRole !== "user" || userRole !== "member") && (
                    <li>
                        <Link to="/dashboard/dashboardHome">Dashboard</Link>
                    </li>
                )}
                <li>
                    <a
                        onClick={logOut}
                        className="text-red-500 flex justify-between"
                    >
                        Logout
                        <IoIosLogOut />
                    </a>
                </li>
            </ul>
        </div>
    );
};

export default UserMenu;
