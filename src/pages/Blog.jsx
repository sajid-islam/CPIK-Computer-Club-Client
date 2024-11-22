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
    <div className="py-10">
      <div className="w-full text-center mb-12 ">
        <h1 className="text-5xl font-extrabold text-gray-800 mt-2">
          Our Blogs
        </h1>
        <p className="text-lg p-3 text-gray-600 mt-1">
          Read the latest updates and stories from our blog
        </p>
      </div>

      <div className="px-5 md:px-10 lg:px-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-center items-center">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="transform transition-all duration-300 hover:scale-105"
          >
            <BlogCard blog={blog} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
