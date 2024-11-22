import { HiOutlineDotsVertical } from "react-icons/hi";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { IoBookmarkOutline } from "react-icons/io5";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const BlogCard = ({ blog }) => {
  return (
    <div className="">
      <div className="rounded-md shadow-md sm:w-full dark:bg-gray-50 dark:text-gray-800 transition duration-300 ease-in transform hover:-translate-y-1 hover:shadow-lg flex flex-col">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center space-x-2">
            <img
              src={blog.author.image}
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
          {/* Options */}
          <div>
            <details className="dropdown">
              <summary className="btn btn-ghost btn-circle">
                <HiOutlineDotsVertical className="w-5 h-5" />
              </summary>
              <ul className="menu dropdown-content bg-base-100 rounded-box z-[1] mt-1 w-16 p- shadow">
                <li className="relative group hover:bg-gray-300 hover:text-gray-900 hover:rounded-lg">
                  <p>
                    <IoBookmarkOutline className="w-5 h-6" />
                  </p>
                  {/* Tooltip */}
                  <span className="absolute right-full ml-2 whitespace-nowrap bg-gray-700 text-white text-sm px-2 py-1 rounded hidden group-hover:block">
                    Bookmark
                  </span>
                </li>
                <li className="relative group hover:bg-gray-300 hover:text-gray-900 hover:rounded-lg">
                  <p>
                    <FaRegEdit className="w-5 h-6" />
                  </p>
                  {/* Tooltip */}
                  <span className="absolute right-full ml-2 whitespace-nowrap bg-gray-700 text-white text-sm px-2 py-1 rounded hidden group-hover:block">
                    Edit Blog
                  </span>
                </li>
                <li className="relative group hover:bg-gray-300 hover:text-gray-900 hover:rounded-lg ">
                  <p>
                    <MdDeleteForever className="w-5 h-6 " />
                  </p>
                  {/* Tooltip */}
                  <span className="absolute right-full ml-2 whitespace-nowrap bg-gray-700 text-white text-sm px-2 py-1 rounded hidden group-hover:block">
                    Delete
                  </span>
                </li>
              </ul>
            </details>
          </div>
        </div>
        <Link to={`/blog/${blog._id}`}>
          <img
            src={blog.coverPhoto}
            alt=""
            className="object-cover object-center w-full h-72 dark:bg-gray-500"
          />
        </Link>
        <div className="p-3 pb-5">
          <div className="space-y-3">
            <Link to={`/blog/${blog._id}`} className="block">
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
  blog: PropTypes.shape({
    profile_img: PropTypes.string,
    user_name: PropTypes.string,
    date: PropTypes.string,
    banner: PropTypes.string,
    id: PropTypes.number,
    title: PropTypes.string,
  }).isRequired,
};
