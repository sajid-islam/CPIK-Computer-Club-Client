import axios from "axios";

const axiosPublic = axios.create({
    baseURL: "https://computerclubapi.w3academy.net",
    // baseURL:"http://localhost:3000",

    withCredentials: true,
});
const useAxiosPublic = () => {
    return axiosPublic;
};

export default useAxiosPublic;
