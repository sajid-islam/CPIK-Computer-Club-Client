import PropTypes from 'prop-types'
import useUserRole from '../hooks/useUserRole';
import { Navigate } from 'react-router-dom';

const NormalUserRoute = ({children}) => {
    const {userRole} = useUserRole()
    if(userRole.role === "user"){
        return children;
    }
    return <Navigate to="/"/>
};

export default NormalUserRoute;

NormalUserRoute.propTypes ={
    children: PropTypes.node
}

