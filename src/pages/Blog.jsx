import BlogCard from "../components/BlogSection/BlogCard";
import useBlogsData from "../hooks/useBlogsData";

const Blog = () => {
    const { blogs, isPending } = useBlogsData();
    console.log(blogs);

    if (isPending) {
        return (
            <div className="w-full h-screen flex justify-center items-center">
                <span className="loading loading-bars loading-lg text-3xl"></span>
            </div>
        );
    }

    return (
        <div className="">
            <div className="px-5 md:px-10 lg:px-28  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16 justify-center items-center">
                {blogs.map((blog) => (
                    <div key={blog.id} className="">
                        <BlogCard blog={blog} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;
