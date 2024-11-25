import { useContext, useState } from "react";
import { MdClose } from "react-icons/md";
import { AuthContext } from "../../context/AuthProvider";
import { IoSend } from "react-icons/io5";
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import { AiOutlineLike } from "react-icons/ai";
import PropTypes from "prop-types";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useUser from "../../hooks/useUser";

const CommentsPanel = ({ isCommentsOpen, setIsCommentsOpen, id }) => {
    const { user } = useContext(AuthContext);
    const axiosPublic = useAxiosPublic();
    const { userData } = useUser();

    const [comment, setComment] = useState("");

    const handleSubmitComment = () => {
        const commentInfo = {
            userId: userData._id,
            comment,
            likes: 0,
        };
        axiosPublic
            .post(`/blogs/comment/${id}`, { comment: commentInfo })
            .then((result) => {
                console.log(result.data);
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
                        Comments {"(10)"}
                    </h1>
                    <span
                        onClick={() => setIsCommentsOpen(false)}
                        className="font-semibold cursor-pointer hover:bg-black/10 rounded-full p-1"
                    >
                        <MdClose size={25} />
                    </span>
                </div>
                <div className="w-full rounded-md shadow-md border mt-5 p-3 space-y-5">
                    <div className="flex items-center gap-3">
                        <img
                            className="h-10 w-10 rounded-full object-cover"
                            src={user.photoURL}
                            alt="user_photo"
                        />
                        <h5 className="">{user.displayName}</h5>
                    </div>
                    <div>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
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
                            disabled={!comment}
                            title="comment"
                            className={
                                "text-secondary disabled:text-gray-400 disabled:cursor-not-allowed"
                            }
                        >
                            <IoSend size={30} />
                        </button>
                    </div>
                </div>
                <div className="mt-10">
                    <h4 className="font-semibold">All Comments</h4>
                    <div className="mt-5 border-t px-2 space-y-3">
                        {/* Commenter */}
                        <div className="flex items-center justify-between ">
                            <div className="flex items-center gap-3 mt-5">
                                <img
                                    className="h-10 w-10 rounded-full object-cover"
                                    src={user.photoURL}
                                    alt="user_photo"
                                />
                                <div>
                                    <h5 className="">{user.displayName}</h5>
                                    <p className="text-[#737373]">
                                        5 hours ago
                                    </p>
                                </div>
                            </div>
                            <button>
                                <IoEllipsisHorizontalSharp size={20} />
                            </button>
                        </div>
                        {/* Comment */}
                        <p>Great Work</p>
                        {/* Action */}
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1 cursor-pointer">
                                <AiOutlineLike size={20} />
                                <span>66</span>
                            </div>
                            <button className="hover:underline">Reply</button>
                        </div>
                    </div>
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
};
