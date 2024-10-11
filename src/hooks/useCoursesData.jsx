import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useCoursesData = () => {
    const AxiosPublic = useAxiosPublic();
    const { data: courses = [], isPending } = useQuery({
        queryKey: ["courses"],
        queryFn: async () => {
            const res = await AxiosPublic("/courses");
            return res.data;
        },
    });

    return { courses, isPending };
};

export default useCoursesData;
