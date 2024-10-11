import UserMenu from "../UserMenu/UserMenu";
import PropTypes from "prop-types";
import { BsBoxArrowLeft } from "react-icons/bs";
import { Link } from "react-router-dom";
const DashboardNavbar = ({ setShowDashboard, showDashboard }) => {
    return (
        <div className="navbar">
            <div className="navbar-start">
                <div>
                    <label
                        onClick={() => setShowDashboard(!showDashboard)}
                        tabIndex={0}
                        role="button"
                        className="btn btn-ghost btn-circle"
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
                                d="M4 6h16M4 12h16M4 18h7"
                            />
                        </svg>
                    </label>
                </div>
            </div>
            <div className="navbar-end flex gap-5">
                <Link
                    to="/"
                    className="hover:text-[#00a8e8] transition duration-300"
                >
                    <BsBoxArrowLeft size={25} />
                </Link>
                <UserMenu />
            </div>
        </div>
    );
};

export default DashboardNavbar;
DashboardNavbar.propTypes = {
    setShowDashboard: PropTypes.func,
    showDashboard: PropTypes.bool,
};
