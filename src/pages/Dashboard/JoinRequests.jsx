import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";

import { FaFacebook } from "react-icons/fa";

const JoinRequests = () => {
    const axios = useAxiosPublic();
    const { data: clubJoinRequests = [], isPending } = useQuery({
        queryKey: ["joinRequests"],
        queryFn: async () => {
            const res = await axios.get("/users/joinRequests");
            return res.data;
        },
    });
    console.log("members", clubJoinRequests);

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
                    className="w-10 h-10 rounded-full"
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
            cell: (info) => "+"+info.getValue(),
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
        columnHelper.accessor("accessRequests", {
            cell: (info) => info.getValue(),
            header: "Request As",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div className="flex gap-2 items-center justify-center">
                    {row.original.socialLinks.map((link) => (
                        <a key={link._id} href={link.facebook} className="text-blue-500" target="_blank">
                            <FaFacebook size={20} />
                        </a>
                    ))}
                </div>
            ),
            header: "Social Links",
        }),
    ];

    const data = useMemo(() => clubJoinRequests || [], [clubJoinRequests]);

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    return (
        <div>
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
        </div>
    );
};

export default JoinRequests;
