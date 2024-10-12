import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";
import { useContext } from "react";
import { AuthContext } from '../context/AuthProvider';

const useUserRole = () => {

    const axiosPublic = useAxiosPublic()
    const {user} = useContext(AuthContext)

    const {data: userRole =[]} = useQuery({
        queryKey:["User Role"],
        queryFn: async () =>{
            const res = await axiosPublic(`/users/checkRole/${user.email}`)
            return res.data
        },
        enabled : !!user
    })

    return {userRole}
};

export default useUserRole;