import { BiLike } from "react-icons/bi";
import { FaRegComment, FaShare } from "react-icons/fa";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoBookmarkOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const BlogCard = ({ blog }) => {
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
              <button
                type="button"
                title="Like post"
                className="flex items-center justify-center"
              >
                <BiLike className="w-5 h-6 " />
              </button>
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
                className="flex items-center justify-center"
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
    </div>
  );
};

export default BlogCard;
BlogCard.propTypes = {
  blog: PropTypes.node,
};
