import { useContext, useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { AuthContext } from "../../context/AuthProvider";
import { IoSend } from "react-icons/io5";
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import { AiOutlineLike } from "react-icons/ai";
import PropTypes from "prop-types";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useUser from "../../hooks/useUser";
import { useQuery } from "@tanstack/react-query";
import { CiUser } from "react-icons/ci";
import toast from "react-hot-toast";
import moment from "moment";

const CommentsPanel = ({
    isCommentsOpen,
    setIsCommentsOpen,
    id,
    blogRefetch,
    commentsWithoutAuthors,
}) => {
    const { user } = useContext(AuthContext);
    const axiosPublic = useAxiosPublic();
    const { userData, userDataRefetch } = useUser();
    const [newComment, setNewComment] = useState("");

    useEffect(() => {
        userDataRefetch();
    }, [userDataRefetch, user]);

    const { data: comments = [], refetch } = useQuery({
        queryKey: ["commenter"],
        queryFn: async () => {
            const commentsWithAuthor = await Promise.all(
                commentsWithoutAuthors.map(async (comment) => {
                    const res = await axiosPublic.get(
                        `/users/findAuthor/${comment.userId}`
                    );
                    return { ...comment, commenter: res.data };
                })
            );
            return commentsWithAuthor;
        },
    });
    console.log(comments);

    const handleSubmitComment = () => {
        const commentInfo = {
            userId: userData._id,
            comment: newComment,
            likes: 0,
        };
        axiosPublic
            .post(`/blogs/comment/${id}`, { comment: commentInfo })
            .then((result) => {
                if (result.status === 200) {
                    commentsWithoutAuthors.push(commentInfo);
                    setNewComment("");
                    blogRefetch().then(() => {
                        refetch();
                    });
                }
            })
            .catch((error) => {
                console.error(error);
            });
    };
    return (
        <aside
            className={`fixed top-14 md:top-0 ${
                isCommentsOpen ? "right-0" : "-right-full"
            } h-full w-full flex transition-all duration-500`}
        >
            <div
                onClick={() => setIsCommentsOpen(false)}
                className={`h-full w-full transition-none hidden md:block ${
                    isCommentsOpen && "bg-black/5"
                } cursor-pointer`}
            />

            <div className="h-full w-full md:w-[500px] rounded-t-2xl md:rounded-none border-t-2 md:border-none border-black float-right bg-white shadow-xl p-5 overflow-y-auto">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-semibold">
                        Comments {`(${comments.length})`}
                    </h1>
                    <span
                        onClick={() => setIsCommentsOpen(false)}
                        className="font-semibold cursor-pointer hover:bg-black/10 rounded-full p-1"
                    >
                        <MdClose size={25} />
                    </span>
                </div>
                {user && (
                    <div className="w-full rounded-md shadow-md border mt-5 p-3 space-y-5">
                        <div className="flex items-center gap-3">
                            {user ? (
                                <img
                                    className="h-10 w-10 rounded-full object-cover"
                                    src={user?.photoURL}
                                    alt="user_photo"
                                />
                            ) : (
                                <CiUser
                                    size={40}
                                    className="p-1 bg-secondary text-white rounded-full "
                                />
                            )}
                            <h5 className="">{user?.displayName}</h5>
                        </div>
                        <div>
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className="border-0 outline-none resize-none w-full overflow-hidden"
                                onInput={(e) => {
                                    (e.target.style.height = "auto"),
                                        (e.target.style.height = `${e.target.scrollHeight}px`);
                                }}
                                placeholder="Write Your Comment "
                            ></textarea>
                        </div>
                        <div className="w-full flex justify-end">
                            <button
                                onClick={handleSubmitComment}
                                disabled={!newComment || !userData._id}
                                title="comment"
                                className={
                                    "text-secondary disabled:text-gray-400 disabled:cursor-not-allowed"
                                }
                            >
                                <IoSend size={30} />
                            </button>
                        </div>
                    </div>
                )}
                <div className="mt-10">
                    <h4 className="font-semibold">All Comments</h4>
                    {comments.map((comment, i) => (
                        <div key={i} className="mt-5 border-t px-2 space-y-3">
                            {/* Commenter */}
                            <div className="flex items-center justify-between ">
                                <div className="flex items-center gap-3 mt-5">
                                    <img
                                        className="h-10 w-10 rounded-full object-cover"
                                        src={comment.commenter.image}
                                        alt="user_photo"
                                    />
                                    <div>
                                        <h5 className="">
                                            {comment.commenter.name}
                                        </h5>
                                        <p className="text-[#737373]">
                                            {moment(comment?.date).fromNow()}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toast("Coming Soon...!")}
                                >
                                    <IoEllipsisHorizontalSharp size={20} />
                                </button>
                            </div>
                            {/* Comment */}
                            <p>{comment.comment}</p>
                            {/* Action */}
                            <div className="flex justify-between items-center">
                                <div
                                    onClick={() => toast("Coming Soon...!")}
                                    className="flex items-center gap-1 cursor-pointer"
                                >
                                    <AiOutlineLike size={20} />
                                    <span>{comment.likes}</span>
                                </div>
                                <button
                                    onClick={() => toast("Coming Soon...!")}
                                    className="hover:underline"
                                >
                                    Reply
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default CommentsPanel;

CommentsPanel.propTypes = {
    isCommentsOpen: PropTypes.bool,
    setIsCommentsOpen: PropTypes.func,
    id: PropTypes.string,
    blogRefetch: PropTypes.func,
    commentsWithoutAuthors: PropTypes.array,
};
