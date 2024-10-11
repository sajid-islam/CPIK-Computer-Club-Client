import { useState } from "react";
import { BiLike } from "react-icons/bi";
import {
    FaRegComment,
    FaShare,
    FaFacebook,
    FaLinkedin,
    FaInstagram,
    FaCopy,
} from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoBookmarkOutline, IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import Swal from "sweetalert2";

const BlogCard = ({ blog }) => {
    const [showSharePopup, setShowSharePopup] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);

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
        <div className="">
            <div className="rounded-md shadow-md sm:w-full dark:bg-gray-50 dark:text-gray-800 transition duration-300 ease-in transform hover:-translate-y-1 hover:shadow-lg flex flex-col">
                <div className="flex items-center justify-between p-3">
                    <div className="flex items-center space-x-2">
                        <img
                            src={blog.profile_img}
                            alt=""
                            className="object-cover object-center w-8 h-8 rounded-full shadow-sm dark:bg-gray-500 dark:border-gray-300"
                        />
                        <div className="-space-y-1">
                            <h2 className="text-sm font-semibold leading-none">
                                {blog.user_name}
                            </h2>
                            <span className="inline-block text-xs leading-none dark:text-gray-600">
                                {blog.date}
                            </span>
                        </div>
                    </div>
                    <button title="Open options" type="button">
                        <HiOutlineDotsVertical className="w-5 h-5" />
                    </button>
                </div>
                <Link to={`/blog/${blog.id}`}>
                    <img
                        src={blog.banner}
                        alt=""
                        className="object-cover object-center w-full h-72 dark:bg-gray-500"
                    />
                </Link>
                <div className="p-3 pb-5">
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

                    <div className="space-y-3 mt-3">
                        <Link to={`/blog/${blog.id}`} className="block">
                            <p className="text-xl font-semibold hover:underline capitalize line-clamp-2">
                                {blog.title}
                            </p>
                        </Link>
                    </div>
                </div>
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

export default BlogCard;

BlogCard.propTypes = {
    blog: PropTypes.shape({
        profile_img: PropTypes.string,
        user_name: PropTypes.string,
        date: PropTypes.string,
        banner: PropTypes.string,
        id: PropTypes.number,
        title: PropTypes.string,
    }).isRequired,
};
