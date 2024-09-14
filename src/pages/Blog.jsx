import { useEffect, useState } from "react";
import BlogBanner from "../components/Banner/BlogBanner";
import BlogCard from "../components/CoursesSection/BlogSection/BlogCard";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("../../public/Blog.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  return (
    <div className="">
      <BlogBanner />

      <div className="px-5 md:px-10 lg:px-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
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
