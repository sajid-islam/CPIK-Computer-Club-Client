import axios from "axios";

const axiosPrivate = axios.create({
    baseURL: "https://computerclubapi.w3academy.net",
    // baseURL: "http://localhost:3000",

    withCredentials: true,
});
const useAxiosPrivate = () => {
    return axiosPrivate;
};

export default useAxiosPrivate;
