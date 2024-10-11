import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { Navigate, useLocation } from "react-router-dom";
import Loading from "../components/Loading/Loading";
import PropTypes from "prop-types";

const PrivateRoute = ({ children }) => {
    const { loading, user } = useContext(AuthContext);
    const { pathname } = useLocation();
    if (loading) {
        return <Loading />;
    }
    if (user) {
        return children;
    }
    return <Navigate state={pathname} to="/signIn" />;
};

export default PrivateRoute;
PrivateRoute.propTypes = {
    children: PropTypes.node,
};
