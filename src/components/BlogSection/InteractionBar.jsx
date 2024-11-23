import { SlLike } from "react-icons/sl";
import { FaRegComment } from "react-icons/fa";
import { MdOutlineBookmarkAdd } from "react-icons/md";
// import { MdBookmarkAdded } from "react-icons/md";
import { AiOutlineShareAlt } from "react-icons/ai";

const InteractionBar = () => {
    return (
        <div className="px-5 flex justify-between ">
            <div className="flex gap-10">
                <div className="flex items-center gap-2 text-[#737373] hover:text-black cursor-pointer">
                    <SlLike size={20} />
                    <span>1.2k</span>
                </div>
                <div className="flex items-center gap-2 text-[#737373] hover:text-black cursor-pointer">
                    <FaRegComment size={20} />
                    <span>80</span>
                </div>
            </div>
            <div className="flex gap-5">
                <div className="text-[#737373] hover:text-black cursor-pointer">
                    <MdOutlineBookmarkAdd size={25} />
                </div>
                <div className="text-[#737373] hover:text-black cursor-pointer">
                    <AiOutlineShareAlt size={25}/>
                </div>
            </div>
        </div>
    );
};

export default InteractionBar;
