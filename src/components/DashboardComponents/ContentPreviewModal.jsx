import DOMPurify from "dompurify";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";

const ContentPreviewModal = ({ sanitizedContent, id }) => {
    const [content, setContent] = useState("");

    useEffect(() => {
        if (sanitizedContent) {
            const cleanContent = DOMPurify.sanitize(sanitizedContent);

            // Apply Tailwind classes to the content
            let contentWithClasses = cleanContent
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
                .replace(
                    /<hr>/g,
                    '<hr class="my-4 border-t-2 border-gray-300">'
                ); // Horizontal rule with margin

            setContent(contentWithClasses);
        }
    }, [sanitizedContent]);
    return (
        <div>
            <dialog id={`my_modal_${id}`} className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                            ✕
                        </button>
                    </form>
                    <div
                        className="py-4"
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                    {/* <div>{sanitizedContent}</div> */}
                </div>
            </dialog>
        </div>
    );
};

export default ContentPreviewModal;

ContentPreviewModal.propTypes = {
    sanitizedContent: PropTypes.string,
    id: PropTypes.string,
};
