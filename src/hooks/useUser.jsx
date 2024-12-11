import { useQuery } from "@tanstack/react-query";
import useAxiosPrivate from "./useAxiosPrivate";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const useUser = () => {
    const axiosPrivate = useAxiosPrivate();
    const { user } = useContext(AuthContext);

    const { data: userData = [], refetch } = useQuery({
        queryKey: ["user data"],
        queryFn: async () => {
            const res = await axiosPrivate.get(`/users?email=${user.email}`);
            return res.data;
        },
    });
    return { userData, userDataRefetch: refetch };
};

export default useUser;
