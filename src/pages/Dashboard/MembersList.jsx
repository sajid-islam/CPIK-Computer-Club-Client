import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";
import Loading from "../../components/Loading/Loading";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import { useQuery } from "@tanstack/react-query";
import { FaFacebook } from "react-icons/fa";

const MembersList = () => {
    const axiosPrivate = useAxiosPrivate();
    const { data: membersList = [], isPending } = useQuery({
        queryKey: ["membersList"],
        queryFn: async () => {
            const res = await axiosPrivate.get("/users/membersList");
            return res.data;
        },
    });

    const columnHelper = createColumnHelper();
    const columns = [
        columnHelper.accessor("#", {
            cell: (info) => info.row.index + 1,
            header: "S.NO",
        }),
        columnHelper.accessor("image", {
            cell: (info) => (
                <img
                    src={info.getValue()}
                    className="w-8 h-8 rounded-full"
                    alt="userImage"
                />
            ),
            header: "Image",
        }),
        columnHelper.accessor("name", {
            cell: (info) => info.getValue(),
            header: "Name",
        }),
        columnHelper.accessor("email", {
            cell: (info) => info.getValue(),
            header: "Email",
        }),
        columnHelper.accessor("phone", {
            cell: (info) => "+" + info.getValue(),
            header: "Phone",
        }),
        columnHelper.accessor("boardRoll", {
            cell: (info) => info.getValue(),
            header: "Board Roll",
        }),
        columnHelper.accessor("department", {
            cell: (info) => info.getValue(),
            header: "Department",
        }),
        columnHelper.accessor("semester", {
            cell: (info) => info.getValue(),
            header: "Semester",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div className="flex gap-2 items-center justify-center">
                    {row.original.socialLinks.map((link) => (
                        <a
                            key={link._id}
                            href={link.facebook}
                            className="text-blue-500"
                            target="_blank"
                        >
                            <FaFacebook size={20} />
                        </a>
                    ))}
                </div>
            ),
            header: "Social Links",
        }),
    ];

    const data = useMemo(() => membersList || [], [membersList]);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isPending) {
        return <Loading />;
    }

    return (
        <div className="z-10 overflow-x-auto">
            {membersList.length > 0 ? (
                <table className="table">
                    <thead>
                        {table.getHeaderGroups().map((headerGroup, idx) => (
                            <tr key={idx}>
                                {headerGroup.headers.map((header, idx) => (
                                    <th key={idx}>
                                        {flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map((row, idx) => (
                            <tr key={idx}>
                                {row.getVisibleCells().map((cell, idx) => (
                                    <td key={idx}>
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
            ) : (
                <h1 className="text-3xl font-bold text-center">
                    No Members Found
                </h1>
            )}
        </div>
    );
};

export default MembersList;
