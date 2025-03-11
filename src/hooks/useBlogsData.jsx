import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useBlogsData = () => {
    const axiosPublic = useAxiosPublic();
    const { data: blogs = [], isPending } = useQuery({
        queryKey: ["published blogs"],
        queryFn: async () => {
            const res = await axiosPublic("/blogs/published");
            const blogWithAuthor = await Promise.all(
                res.data.map(async (blog) => {
                    const authorRes = await axiosPublic.get(
                        `/users/findAuthor/${blog.authorId}`
                    );
                    return { ...blog, author: authorRes.data };
                })
            );
            return blogWithAuthor;
        },
    });
    return { blogs, isPending };
};

export default useBlogsData;
