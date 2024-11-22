import { Link } from "react-router-dom";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import { MdPostAdd } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { MdOutlinePublish } from "react-icons/md";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./Dashboard.css";

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    getPaginationRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import ContentPreviewModal from "../../components/DashboardComponents/ContentPreviewModal";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";

const AllBlogs = () => {
    const axiosPrivate = useAxiosPrivate();

    const breadcrumbData = [
        { path: "/dashboard/dashboardHome", label: "Dashboard" },
        { path: "/dashboard/allBlogs", label: "Blogs" },
    ];

    const { data: blogs = [], refetch } = useQuery({
        queryKey: ["Unpublished Blogs"],
        queryFn: async () => {
            const res = await axiosPrivate.get("/blogs");
            const blogsWithAuthor = await Promise.all(
                res.data.map(async (blog) => {
                    const authorRes = await axiosPrivate.get(
                        `/users/findAuthor/${blog.authorId}`
                    );
                    return { ...blog, author: authorRes.data };
                })
            );

            return blogsWithAuthor;
        },
    });

    const handlePublishBlog = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            imageUrl: "https://i.postimg.cc/W1wt2Ct9/Questions-bro.png",
            imageHeight: "200px",
            showCancelButton: true,
            confirmButtonColor: "#002340",
            cancelButtonColor: "#fffff",
            confirmButtonText: "Yes, Publish it!",
        }).then((result) => {
            if (result.isConfirmed) {
                axiosPrivate.post(`/blogs/publish/${id}`).then((res) => {
                    if (res.status === 200) {
                        toast.success("Blog Published");
                        refetch();
                    }
                });
            }
        });
    };

    const data = useMemo(() => blogs, [blogs]);

    const columnHelper = createColumnHelper();

    const columns = [
        columnHelper.accessor("#", {
            cell: (info) => info.row.index + 1,
            header: "SL NO.",
        }),
        columnHelper.accessor("coverPhoto", {
            cell: (info) => (
                <img
                    src={info.getValue()}
                    alt="author_image"
                    className="h-10 rounded-sm object-cover"
                />
            ),
            header: "Cover",
        }),
        columnHelper.accessor("author.name", {
            cell: (info) => info.getValue(),
            header: "Name",
        }),
        columnHelper.accessor("author.email", {
            cell: (info) => info.getValue(),
            header: "Email",
        }),
        columnHelper.accessor("title", {
            cell: (info) => (
                <div
                    title={info.getValue()}
                    className="text-ellipsis cursor-pointer"
                >
                    {info.getValue().slice(0, 20) + "..."}
                </div>
            ),
            header: "Title",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <>
                    <div
                        onClick={() =>
                            document
                                .getElementById(`my_modal_${row.original._id}`)
                                .showModal()
                        }
                        className="cursor-pointer p-1 rounded-md hover:bg-gray-200"
                        dangerouslySetInnerHTML={{
                            __html: row.original.content.slice(0, 50) + "...",
                        }}
                    />
                    <ContentPreviewModal
                        sanitizedContent={row.original.content}
                        id={row.original._id}
                    />
                </>
            ),
            header: "Content",
        }),
        columnHelper.accessor("status", {
            cell: (info) => (
                <button
                    className={`py-1 px-2 rounded-md cursor-text ${
                        info.getValue() === "Unpublished" &&
                        "bg-yellow-100 hover:bg-yellow-100 text-yellow-600 border-0"
                    }
                    ${
                        info.getValue() === "Published" &&
                        "bg-green-100 text-green-600"
                    }`}
                >
                    {info.getValue()}
                </button>
            ),
            header: "Status",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <button
                    disabled={row.original.status === "Published"}
                    onClick={() => handlePublishBlog(row.original._id)}
                    className="flex items-center gap-1 w-full bg-green-100 text-green-600 py-1 px-2 rounded-md publish-btn shadow"
                >
                    Publish <MdOutlinePublish size={15} />
                </button>
            ),
            header: "Action",
        }),
    ];

    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 5,
    });

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onPaginationChange: setPagination,
        state: {
            pagination,
        },
    });

    return (
        <section>
            <div className="flex justify-between items-center">
                <div>
                    <h3 className="text-2xl font-semibold">Blogs</h3>
                    <BreadCrumbs breadcrumbData={breadcrumbData} />
                </div>
                <Link to="/dashboard/create-a-blog" className="btn primary-btn">
                    <button>Create New</button>
                    <MdPostAdd size={20} />
                </Link>
            </div>
            {blogs.length > 0 ? (
                <div>
                    <div className="overflow-x-auto mt-10">
                        <table className="table border">
                            <thead>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <tr key={headerGroup.id}>
                                        {headerGroup.headers.map((header) => (
                                            <th key={header.id}>
                                                {header.isPlaceholder
                                                    ? null
                                                    : flexRender(
                                                          header.column
                                                              .columnDef.header,
                                                          header.getContext()
                                                      )}
                                            </th>
                                        ))}
                                    </tr>
                                ))}
                            </thead>
                            <tbody>
                                {table.getRowModel().rows.map((row) => (
                                    <tr key={row.id}>
                                        {row.getVisibleCells().map((cell) => (
                                            <td key={cell.id}>
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext()
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-between mt-3 px-4">
                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="border-2 rounded-md border-secondary text-secondary p-2 hover:bg-secondary hover:text-white transition duration-200"
                        >
                            <FaArrowLeft />
                        </button>
                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="border-2 rounded-md border-secondary text-secondary p-2 hover:bg-secondary hover:text-white transition duration-200"
                        >
                            <FaArrowRight />
                        </button>
                    </div>
                </div>
            ) : (
                <h1 className="text-3xl mt-20 font-bold text-center">
                    No Blogs Available
                </h1>
            )}
        </section>
    );
};

export default AllBlogs;
