import { Link, useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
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
import { IoClose } from "react-icons/io5";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Loading from "../Loading/Loading";
import DOMPurify from "dompurify";

const BlogDetails = () => {
    const axiosPublic = useAxiosPublic();
    const { slug } = useParams();

    // States for like and share
    const [showSharePopup, setShowSharePopup] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);

    // scroll for the comment section
    const commentSectionRef = useRef(null);
    const [content, setContent] = useState("");

    const { data: blog = {}, isLoading } = useQuery({
        queryKey: ["blog details"],
        queryFn: async () => {
            const res = await axiosPublic.get(`/blogs/${slug}`);
            const authorRes = await axiosPublic.get(
                `/users/findAuthor/${res.data.authorId}`
            );
            return { ...res.data, author: authorRes.data };
        },
    });

    useEffect(() => {
        const sanitizedContent = DOMPurify.sanitize(blog.content);
        const contentWithClasses = sanitizedContent
            .replace(/<p>/g, '<p class="text-gray-800 my-4">') // Add margin and text color to <p>
            .replace(/<h1>/g, '<h1 class="text-2xl font-extrabold my-4">') // Large title
            .replace(/<h2>/g, '<h2 class="text-xl font-bold my-4">') // Secondary heading
            .replace(/<h3>/g, '<h3 class="text-lg font-semibold my-3">') // Tertiary heading
            .replace(/<h4>/g, '<h4 class="text-md font-medium my-2">') // Smaller heading
            .replace(/<h5>/g, '<h5 class="text-sm font-medium my-2">') // Even smaller heading
            .replace(/<h6>/g, '<h6 class="text-xs font-medium my-2">') // Smallest heading
            .replace(/<ul>/g, '<ul class="list-disc pl-6 my-2">') // Style unordered lists
            .replace(/<ol>/g, '<ol class="list-decimal pl-6 my-2">') // Style ordered lists
            .replace(/<li>/g, '<li class="my-1">') // List item margin
            .replace(/<a>/g, '<a class="text-blue-600 hover:underline">') // Link styling
            .replace(
                /<code>/g,
                '<code class="bg-[#293138] p-1 rounded-md text-sm font-mono">'
            ) // Code block

            .replace(
                /<table>/g,
                '<table class="table-auto w-full border-collapse my-4">'
            ) // Table styling
            .replace(/<th>/g, '<th class="border-b px-4 py-2 text-left">') // Table header cell
            .replace(/<tr>/g, '<tr class="border-b">') // Table row styling
            .replace(/<td>/g, '<td class="px-4 py-2">') // Table data cell
            .replace(
                /<img>/g,
                '<img class="max-w-full h-auto rounded-md my-2" />'
            ) // Image styling
            .replace(
                /<blockquote>/g,
                '<blockquote class="border-l-4 pl-4 italic text-gray-600 my-4">'
            ) // Blockquote styling
            .replace(/<strong>/g, '<strong class="font-semibold">') // Bold text
            .replace(/<em>/g, '<em class="italic">') // Italic text
            .replace(/<br>/g, '<br class="my-2">') // Line break with margin
            .replace(/<hr>/g, '<hr class="my-4 border-t-2 border-gray-300">'); // Horizontal rule with margin
        setContent(contentWithClasses);
    }, [blog.content]);

    // popup for share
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

    // Function to scroll to comment section
    const scrollToCommentSection = () => {
        commentSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="p-5 md:px-10 max-w-4xl mx-auto">
            <div className="fixed top-16 lg:top-20 left-3 md:left-10 lg:left-20">
                <Link to="/blog">
                    <FaCircleArrowLeft className="w-8 h-8" />
                </Link>
            </div>
            <div>
                <div className="space-y-4">
                    <div className="space-y-4">
                        <img
                            src={blog.coverPhoto}
                            alt=""
                            className="block object-cover object-center w-full rounded-md  dark:bg-gray-500"
                        />
                        <h3 className="text-3xl font-semibold mt-5">
                            {blog.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                            <img
                                src={blog.author.image}
                                alt=""
                                className="object-cover object-center w-12 h-12 rounded-full shadow-lg dark:bg-gray-500 dark:border-gray-300"
                            />
                            <div>
                                <h2 className="text-lg font-semibold leading-none">
                                    {blog.author.name}
                                </h2>
                                <div className="flex gap-2 items-center text-[#737373]">
                                    <p>
                                        {Math.ceil(
                                            content.split(/\s+/).length / 265
                                        )} min read
                                    </p>
                                    <span>•</span>
                                    <p>
                                        {new Date(
                                            blog.publishedDate.split("T")[0]
                                        ).toLocaleDateString("en-US",{
                                            year:"numeric",
                                            month:"long",
                                            day:"numeric"
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <a
                            rel="noopener noreferrer"
                            href="#"
                            className="block"
                        ></a>
                        <p
                            className="text-lg"
                            dangerouslySetInnerHTML={{ __html: content }}
                        />
                    </div>

                    {/* like, share, comment */}
                    <div className="flex items-center justify-between ">
                        <div className="flex items-center gap-5 mt-3">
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
                                    <BiLike className=" w-7 h-7" />
                                </button>
                                {likeCount > 0 && (
                                    <span className="absolute -top-2 -right-2  text-black text-xs rounded-full px- py-0.5">
                                        {likeCount}
                                    </span>
                                )}
                            </div>
                            {/* Comment Button */}
                            <button
                                type="button"
                                id="comment"
                                title="Add a comment"
                                className="flex items-center justify-center hover:text-sky-500"
                                onClick={scrollToCommentSection}
                            >
                                <FaRegComment className="w-7 h-7" />
                            </button>
                            <button
                                type="button"
                                title="Share post"
                                onClick={toggleSharePopup}
                                className="flex items-center justify-center hover:text-sky-500"
                            >
                                <FaShare className="w-7 h-7 " />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <hr className="my-4 border-gray-200 dark:border-gray-700" />

            {/* Comments Section */}
            <div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                ref={commentSectionRef}
            >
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

            {/* Add a comment */}
            <div className="p-4">
                <h2 className="text-2xl font-bold mb-3">Add a Comment</h2>
                <textarea
                    id="comment"
                    name="comment"
                    rows="4"
                    placeholder="Enter your comment here..."
                    className="w-full md:w-2/3 lg:w-1/3 h-20 p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500  dark:text-gray-200 dark:border-gray-600"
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

export default BlogDetails;
