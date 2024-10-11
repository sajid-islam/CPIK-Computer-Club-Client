import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaCircleArrowLeft } from "react-icons/fa6";

const BlogDescription = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await axios("/Blogs.json");
                const foundBlog = res.data.find((b) => b.id === parseInt(id));
                setBlog(foundBlog);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching blog data:", error);
                setError("Error fetching blog data");
                setIsLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (isLoading) {
        return (
            <div className="w-full h-screen flex justify-center items-center">
                <span className="loading loading-bars loading-lg text-3xl"></span>
            </div>
        );
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className="p-5 md:px-10 lg:px-28">
            <div className="fixed top-16 lg:top-20 left-3 md:left-10 lg:left-20">
                <Link to="/blog">
                    <button className="font-bold rounded-full shadow-lg shadow-gray-700 hover:bg-sky-400 hover:text-white hover:shadow-gray-900 hover:shadow-900 ">
                        <FaCircleArrowLeft className="w-8 h-8" />
                    </button>
                </Link>
            </div>
            <div className="p-4">
                <div className="space-y-4">
                    <div className="space-y-2">
                        <img
                            src={blog.banner}
                            alt=""
                            className="block object-cover object-center w-full rounded-md h-96 dark:bg-gray-500"
                        />
                        <div className="flex items-center space-x-2 pt-4">
                            <img
                                src={blog.profile_img}
                                alt=""
                                className="object-cover object-center w-12 h-12 rounded-full shadow-lg dark:bg-gray-500 dark:border-gray-300"
                            />
                            <div className="-space-y-1">
                                <h2 className="text-lg font-semibold leading-none">
                                    {blog.user_name}
                                </h2>
                                <span className="inline-block text-sm leading-none dark:text-gray-600">
                                    {blog.date}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <a rel="noopener noreferrer" href="#" className="block">
                            <h3 className="text-3xl font-semibold dark:text-default-600">
                                {blog.title}
                            </h3>
                        </a>
                        <p className="text-xl dark:text-gray-700">
                            {blog.category}
                        </p>
                        <p className="leading-snug dark:text-gray-600 text-lg">
                            {blog.long_description}
                        </p>
                    </div>
                </div>
            </div>

            <hr className="my-4 border-gray-200 dark:border-gray-700" />

            {/* Comments */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {blog.comments.map((comment) => (
                    <div key={comment.comment_id} className="bg-white">
                        <div className="flex space-x-3">
                            <div className="flex-shrink-0">
                                <img
                                    src={comment.user_img}
                                    alt=""
                                    className="w-10 h-10 rounded-full object-cover"
                                />
                            </div>
                            <div className="dark:bg-gray-200 text-black rounded-md shadow-md p-4">
                                <h4 className="text-lg font-semibold ">
                                    {comment.user_name}
                                </h4>
                                <span className="text-xs text-gray-600 ">
                                    {comment.date} at {comment.time}
                                </span>
                                <p className="mt-2 text-gray-950">
                                    {comment.comment}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 " id="comment">
                <h2 className="text-2xl font-bold mb-3">Add a Comment</h2>
                <textarea
                    id="comment"
                    name="comment"
                    rows="4"
                    placeholder="Enter your comment here..."
                    className="w-full md:w-2/3 lg:w-1/3 h-20 p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-600"
                ></textarea>
                <br />
                <button
                    type="button"
                    className="mt-2 px-4 py-2 secondary-btn btn"
                >
                    Submit Comment
                </button>
            </div>
        </div>
    );
};

export default BlogDescription;
