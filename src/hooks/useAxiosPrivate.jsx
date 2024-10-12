import axios from "axios";

const axiosPrivate = axios.create({
    // baseURL:"https://cpik-cm-club-server.vercel.app",
    baseURL: "http://localhost:3000",

    // withCredentials: true
});
const useAxiosPrivate = () => {
    return axiosPrivate;
};

export default useAxiosPrivate;
