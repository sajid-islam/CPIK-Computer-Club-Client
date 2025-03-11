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
    getFilteredRowModel,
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
            console.log(result);
            if (result.isConfirmed) {
                axiosPrivate.put(`/blogs/publish/${id}`).then((res) => {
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
            filterFn: "equals",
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
    const [filtering, setFiltering] = useState("");
    const [columnFilters, setColumnFilters] = useState([]);
    console.log(columnFilters);
    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onPaginationChange: setPagination,
        onGlobalFilterChange: setFiltering,
        onColumnFiltersChange: setColumnFilters,
        state: {
            pagination,
            globalFilter: filtering,
            columnFilters,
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
                <div className="mt-10">
                    <div className="flex flex-col md:flex-row gap-5">
                        <label className="input input-bordered flex items-center gap-2 w-full md:max-w-xs">
                            <input
                                value={filtering}
                                onChange={(e) => setFiltering(e.target.value)}
                                type="text"
                                className="grow"
                                placeholder="Search"
                            />
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 16 16"
                                fill="currentColor"
                                className="h-4 w-4 opacity-70"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </label>
                        <select
                            defaultValue=""
                            onChange={(e) => {
                                if (e.target.value === "") {
                                    return setColumnFilters([]);
                                } else {
                                    setColumnFilters([
                                        { id: "status", value: e.target.value },
                                    ]);
                                }
                            }}
                            className="select select-bordered w-full md:max-w-xs"
                        >
                            <option disabled value="">
                                Status
                            </option>
                            <option value="">All</option>
                            <option value="Published">Published</option>
                            <option value="Unpublished">Unpublished</option>
                        </select>
                    </div>
                    <div className="overflow-x-auto mt-5">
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
                    {blogs.length > 5 && (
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
                    )}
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
