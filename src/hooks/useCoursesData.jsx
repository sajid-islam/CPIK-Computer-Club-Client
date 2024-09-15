import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useCoursesData = () => {
    const { data: courses = [], isPending } = useQuery({
        queryKey: ["courses"],
        queryFn: async () => {
            const res = await axios("courses.json")
            return res.data
        }
    })
    
    return { courses, isPending }
};

export default useCoursesData;