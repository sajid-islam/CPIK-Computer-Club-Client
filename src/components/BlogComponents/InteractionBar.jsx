import { AiOutlineLike } from "react-icons/ai";
import { AiFillLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { MdOutlineBookmarkAdd } from "react-icons/md";
// import { MdBookmarkAdded } from "react-icons/md";
import { AiOutlineShareAlt } from "react-icons/ai";
import PropTypes from "prop-types";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { useState } from "react";
import toast from "react-hot-toast";

const InteractionBar = ({
    likes,
    comments,
    id,
    refetch,
    setIsCommentsOpen,
}) => {
    const axiosPublic = useAxiosPublic();

    const [isLiked, setIsLiked] = useState(false);
    const handleLike = () => {
        setIsLiked((prevIsLiked) => {
            const newIsLikes = !prevIsLiked;
            console.log(newIsLikes);
            axiosPublic
                .put(`/blogs/like/${id}`, { isLiked: newIsLikes })
                .then((res) => {
                    if (res.status === 200) {
                        refetch();
                    }
                })
                .catch((error) => {
                    console.error(error);
                });
            return newIsLikes;
        });
    };
    return (
        <div className="px-5 flex justify-between ">
            <div className="flex gap-10">
                <div
                    onClick={handleLike}
                    className="flex items-center gap-2 text-[#737373] hover:text-black cursor-pointer"
                >
                    {isLiked ? (
                        <AiFillLike className="text-black" size={25} />
                    ) : (
                        <AiOutlineLike size={25} />
                    )}
                    <span>{likes}</span>
                </div>
                <div
                    onClick={() => setIsCommentsOpen(true)}
                    className="flex items-center gap-2 text-[#737373] hover:text-black cursor-pointer"
                >
                    <FaRegComment size={20} />
                    <span>{comments.length}</span>
                </div>
            </div>
            <div className="flex gap-5">
                <div
                    onClick={() => toast("Coming Soon...!")}
                    className="text-[#737373] hover:text-black cursor-pointer"
                >
                    <MdOutlineBookmarkAdd size={25} />
                </div>
                <div
                    onClick={() => toast("Coming Soon...!")}
                    className="text-[#737373] hover:text-black cursor-pointer"
                >
                    <AiOutlineShareAlt size={25} />
                </div>
            </div>
        </div>
    );
};

export default InteractionBar;

InteractionBar.propTypes = {
    likes: PropTypes.number,
    comments: PropTypes.array,
    id: PropTypes.string,
    refetch: PropTypes.func,
    setIsCommentsOpen: PropTypes.func,
};
