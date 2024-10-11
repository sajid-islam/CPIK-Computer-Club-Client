import { NavLink } from "react-router-dom";
import "./BreadCrumbs.css";
import PropTypes from "prop-types";
const BreadCrumbs = ({ breadcrumbData }) => {
    return (
        <div className="breadcrumbs">
            <ul>
                {breadcrumbData?.map((breadCrump, idx) => (
                    <li key={idx}>
                        {/* 3  */}
                        {idx === breadcrumbData.length - 1 ? (
                            <NavLink className="breadcrumb-link">
                                {breadCrump.label}
                            </NavLink>
                        ) : (
                            <NavLink
                                className="breadcrumb-link"
                                to={breadCrump.path}
                            >
                                {breadCrump.label}
                            </NavLink>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default BreadCrumbs;

BreadCrumbs.propTypes = {
    breadcrumbData: PropTypes.array,
};
