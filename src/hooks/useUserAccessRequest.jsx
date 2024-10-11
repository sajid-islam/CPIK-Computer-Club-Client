import { useContext } from "react";
import useAxiosPublic from "./useAxiosPublic";
import { AuthContext } from "../context/AuthProvider";
import { useQuery } from "@tanstack/react-query";

const useUserAccessRequest = () => {
    const axiosPublic = useAxiosPublic();
    const { user } = useContext(AuthContext);

    const { data: accessRequest = [] } = useQuery({
        queryKey: ["accessRequests"],
        queryFn: async () => {
            const res = await axiosPublic(
                `/users/accessRequests/${user.email}`
            );
            return res.data;
        },
        enabled: !!user,
    });
    return { accessRequest };
};

export default useUserAccessRequest;
