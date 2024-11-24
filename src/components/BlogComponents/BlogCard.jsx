import PropTypes from "prop-types";
import moment from "moment";
import { Link } from "react-router-dom";

const BlogCard = ({ blog }) => {
    const {slug,title, coverPhoto, category, publishedDate, author } = blog;
    return (
        <Link to={`/blog/${slug}`} className="shadow-lg rounded-2xl hover:cursor-pointer h-[440px] flex flex-col">
            <img
                src={coverPhoto}
                className="rounded-tl-2xl rounded-tr-2xl w-full h-[220px] object-cover"
                alt="coverPhoto"
            />
            <div className="py-4 px-3 space-y-4 flex-1">
                <p className="bg-black w-fit rounded-full px-2 text-white">
                    {category.charAt(0).toUpperCase() + category.slice(1).split("-").join(" ")}
                </p>
                <h1 title={title} className="text-2xl font-semibold hover:text-blue-500 hover:underline">{title.slice(0, 40)}{title.length > 40 && "..."}</h1>
            </div>
            <div className="flex gap-3 py-4 px-3">
                <img
                    src={author.image}
                    className="w-12 h-12 rounded-full"
                    alt="author image"
                />
                <div>
                    <p className="font-semibold">{author.name}</p>
                    <p className="text-[#737373]">{moment(publishedDate).fromNow()}</p>
                </div>
            </div>
        </Link>
    );
};

export default BlogCard;

BlogCard.propTypes = {
    blog: PropTypes.object,
};
