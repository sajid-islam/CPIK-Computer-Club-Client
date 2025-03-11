import { createContext, useState } from "react";
import PropTypes from "prop-types";

export const DataContext = createContext(null);

const DataProvider = ({ children }) => {
    const [userProfileImage, setUserProfileImage] = useState("");
    const data = {
        userProfileImage,
        setUserProfileImage,
    };
    return <DataContext.Provider value={data}>{children}</DataContext.Provider>;
};

export default DataProvider;

DataProvider.propTypes = {
    children: PropTypes.node,
};
