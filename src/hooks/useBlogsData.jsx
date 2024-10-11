import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const useBlogsData = () => {
    const { data: blogs = [], isPending } = useQuery({
        queryKey: ["blogs"],
        queryFn: async () => {
            const res = await axios("Blogs.json");
            return res.data;
        },
    });
    return { blogs, isPending };
};

export default useBlogsData;
