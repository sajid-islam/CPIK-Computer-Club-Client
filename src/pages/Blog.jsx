import { Link } from "react-router-dom";
import BlogCard from "../components/BlogSection/BlogCard";
import useBlogsData from "../hooks/useBlogsData";
import { FaRegEdit } from "react-icons/fa";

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
    <div className="bg-gray-100 py-10">
      <div className="w-full text-center mb-12 ">
        <h1 className="text-5xl font-extrabold text-gray-800 mt-2">
          Our Blogs
        </h1>
        <p className="text-lg p-3 text-gray-600 mt-1">
          Read the latest updates and stories from our blog
        </p>
      </div>

      <div className="px-5 md:px-10 lg:px-28 flex justify-end mb-10 -mt-5">
        <Link to="/add-a-blog">
          <button className="btn primary-btn text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-300 w-full md:w-auto mx-auto flex items-center justify-center  ">
            <span className="">Add a New Blog</span>
            <span>
              <FaRegEdit className="text-white text-xl" />
            </span>
          </button>
        </Link>
      </div>

      <div className="px-5 md:px-10 lg:px-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-center items-center">
        {blogs.map((blog) => (
          <div
            key={blog.id}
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
