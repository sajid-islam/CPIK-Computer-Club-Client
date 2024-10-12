import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FaCircleArrowLeft } from "react-icons/fa6";
import {
    FaRegComment,
    FaShare,
    FaFacebook,
    FaLinkedin,
    FaInstagram,
    FaCopy,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { BiLike } from "react-icons/bi";
import { IoBookmarkOutline, IoClose } from "react-icons/io5";


const BlogDescription = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // States for like and share
    const [showSharePopup, setShowSharePopup] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);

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











    const toggleSharePopup = () => {
        setShowSharePopup(!showSharePopup);
    };


    const handleLike = () => {
        setLiked(!liked);
        setLikeCount((prevCount) => (liked ? prevCount - 1 : prevCount + 1));
    };

    const handleShare = (platform) => {
        Swal.fire({
            icon: "success",
            title: `Shared on ${platform}!`,
            showConfirmButton: false,
            timer: 1500,
        });
    };

    const handleCopyLink = () => {
        // navigator.clipboard.writeText(`https://yourblogsite.com/blog/${blog.id}`);
        navigator.clipboard.writeText(
            `https://i.postimg.cc/TP6X32bj/Capture-JPG-8e70fe9f4a44c6c7560200597072c785.jpg`
        );
        Swal.fire({
            icon: "success",
            title: "Link copied!",
            showConfirmButton: false,
            timer: 1500,
        });
    };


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

                    {/* like, share, comment */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            {/* Like Button */}
                            <div className="relative">
                                <button
                                    type="button"
                                    title="Like post"
                                    onClick={handleLike}
                                    className={`flex items-center justify-center p- rounded-full transition-colors duration-300 ${
                                        liked ? "bg-rose-500 text-white" : ""
                                    }`}
                                >
                                    <BiLike className=" w-5 h-6" />
                                </button>
                                {likeCount > 0 && (
                                    <span className="absolute -top-2 -right-2  text-black text-xs rounded-full px- py-0.5">
                                        {likeCount}
                                    </span>
                                )}
                            </div>
                            <Link to={`/blog/${blog.id}#comment`}>
                                <button
                                    type="button"
                                    id="comment"
                                    title="Add a comment"
                                    className="flex items-center justify-center hover:text-sky-500"
                                >
                                    <FaRegComment className="w-5 h-6 " />
                                </button>
                            </Link>
                            <button
                                type="button"
                                title="Share post"
                                onClick={toggleSharePopup}
                                className="flex items-center justify-center hover:text-sky-500"
                            >
                                <FaShare className="w-5 h-6 " />
                            </button>
                        </div>
                        <button
                            type="button"
                            title="Bookmark post"
                            className="flex items-center justify-center"
                        >
                            <IoBookmarkOutline className="w-5 h-6 " />
                        </button>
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


            {/* Add a comment  */}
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











            {/* Share Pop-up */}
            {showSharePopup && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="relative bg-white rounded-lg p-6 shadow-lg space-y-3">
                        {/* Close icon */}
                        <button
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                            onClick={toggleSharePopup}
                        >
                            <IoClose className="w-6 h-6" />
                        </button>

                        <h3 className="text-lg font-semibold">
                            Share this post
                        </h3>
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => handleShare("Facebook")}
                                className="px-4 py-2 bg-blue-600 text-white rounded"
                            >
                                <FaFacebook className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => handleShare("LinkedIn")}
                                className="px-4 py-2 bg-blue-400 text-white rounded"
                            >
                                <FaLinkedin />
                            </button>
                            <button
                                onClick={() => handleShare("Instagram")}
                                className="px-4 py-2 bg-pink-500 text-white rounded"
                            >
                                <FaInstagram />
                            </button>
                            <button
                                onClick={handleCopyLink}
                                className="px-4 py-2 bg-gray-300 rounded"
                            >
                                <FaCopy />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BlogDescription;
