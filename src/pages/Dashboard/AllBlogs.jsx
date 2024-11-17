import { Link } from "react-router-dom";
import BreadCrumbs from "../../components/BreadCrumbs/BreadCrumbs";
import { MdPostAdd } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import ContentPreviewModal from "../../components/DashboardComponents/ContentPreviewModal";

const AllBlogs = () => {
    const axiosPrivate = useAxiosPrivate();

    const breadcrumbData = [
        { path: "/dashboard/dashboardHome", label: "Dashboard" },
        { path: "/dashboard/allBlogs", label: "Blogs" },
    ];

    const { data: blogs = [] } = useQuery({
        queryKey: ["Unpublished Blogs"],
        queryFn: async () => {
            const res = await axiosPrivate.get("/blogs");
            console.log(res);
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
    console.log(blogs);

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
                    className="h-10 rounded-sm"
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
        columnHelper.accessor("content", {
            cell: (info) => (
                <>
                    <div
                        onClick={() =>
                            document.getElementById("my_modal_3").showModal()
                        }
                        className="cursor-pointer p-1 rounded-md hover:bg-gray-200"
                        dangerouslySetInnerHTML={{
                            __html: info.getValue().slice(0, 50) + "...",
                        }}
                    />
                    <ContentPreviewModal sanitizedContent={info.getValue()} />
                </>
            ),
            header: "Content",
        }),
    ];

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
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
                                                  header.column.columnDef
                                                      .header,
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
        </section>
    );
};

export default AllBlogs;
