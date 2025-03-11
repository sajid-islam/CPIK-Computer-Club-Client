import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaCircleArrowLeft } from "react-icons/fa6";
import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Loading from "../Loading/Loading";
import DOMPurify from "dompurify";
import InteractionBar from "./InteractionBar";
import CommentsPanel from "./CommentsPanel";

const BlogDetails = () => {
    const axiosPublic = useAxiosPublic();
    const { slug } = useParams();
    const [content, setContent] = useState("");
    const [isCommentsOpen, setIsCommentsOpen] = useState(false);

    const {
        data: blog = {},
        isLoading,
        refetch,
    } = useQuery({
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

    if (isLoading) {
        return <Loading />;
    }

    return (
        <div className="p-5 md:px-10 max-w-3xl mx-auto">
            <div className="fixed top-16 lg:top-20 left-3 md:left-10 lg:left-20">
                <Link to="/blog">
                    <FaCircleArrowLeft className="w-8 h-8" />
                </Link>
            </div>

            <div className="space-y-4">
                <div className="space-y">
                    <img
                        src={blog.coverPhoto}
                        alt=""
                        className="block object-cover object-center w-full rounded-md  dark:bg-gray-500"
                    />
                    <h3 className="text-3xl font-semibold mt-10">
                        {blog.title}
                    </h3>
                    {/* Interaction Bar */}
                    <div className="flex items-center space-x-2 mt-7">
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
                                    )}{" "}
                                    min read
                                </p>
                                <span>•</span>
                                <p>
                                    {new Date(
                                        blog.publishedDate.split("T")[0]
                                    ).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t-2 border-b-2 my-7 py-3">
                        <InteractionBar
                            likes={blog.likes}
                            comments={blog.comments}
                            id={blog._id}
                            refetch={refetch}
                            setIsCommentsOpen={setIsCommentsOpen}
                        />
                    </div>
                </div>
                <div className="space-y-2">
                    <a rel="noopener noreferrer" href="#" className="block"></a>
                    <p
                        className="text-lg"
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                </div>
            </div>
            {/* Comments Drawer */}
            <div>
                <CommentsPanel
                    isCommentsOpen={isCommentsOpen}
                    setIsCommentsOpen={setIsCommentsOpen}
                    id={blog._id}
                    commentsWithoutAuthors={blog.comments}
                    blogRefetch={refetch}
                />
            </div>
        </div>
    );
};

export default BlogDetails;
