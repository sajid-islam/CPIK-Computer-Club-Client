import { useQuery } from "@tanstack/react-query";
import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table";
import { useMemo } from "react";

import { FaFacebook } from "react-icons/fa";
import Loading from "../../components/Loading/Loading";
import useAxiosPrivate from "../../hooks/useAxiosPrivate";
import Swal from "sweetalert2";
import noDataAnimation from "../../assets/no_data.json";
import Lottie from "lottie-react";

const JoinRequests = () => {
    const axiosPrivate = useAxiosPrivate();
    const {
        data: clubJoinRequests = [],
        isPending,
        refetch,
    } = useQuery({
        queryKey: ["joinRequests"],
        queryFn: async () => {
            const res = await axiosPrivate.get("/users/joinRequests");
            return res.data;
        },
    });

    const handleAcceptRequest = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Accept " + name + " as a member!",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: `Yes, Accept !`,
        }).then((result) => {
            if (result.isConfirmed) {
                axiosPrivate.put(`/users/acceptRequest/${id}`).then((res) => {
                    if (res.data.modifiedCount > 0) {
                        Swal.fire(
                            "Accepted!",
                            "You have accepted " + name + " as a member.",
                            "success"
                        );
                        refetch();
                    }
                });
            }
        });
        console.log(id);
    };

    const handleRejectRequest = (id, name) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Reject " + name + " as a member!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: `Yes, Reject !`,
        }).then((result) => {
            if (result.isConfirmed) {
                axiosPrivate.put(`/users/rejectRequest/${id}`).then((res) => {
                    if (res.data.modifiedCount > 0) {
                        Swal.fire(
                            "Rejected!",
                            "You have rejected " + name + " as a member.",
                            "success"
                        );
                        refetch();
                    }
                });
            }
        });
        console.log(id);
    };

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
        columnHelper.accessor("accessRequests", {
            cell: (info) => info.getValue(),
            header: "Request As",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div className="flex gap-2 items-center justify-center">
                    {row.original.socialLinks.map((link) => (
                        <a
                            key={link._id}
                            href={link.facebook ? link.facebook : ""}
                            className="text-blue-500"
                            target="_blank"
                        >
                            <button
                                disabled={!link.facebook}
                                className={`${!link.facebook && "grayscale"}`}
                            >
                                <FaFacebook size={20} />
                            </button>
                        </a>
                    ))}
                </div>
            ),
            header: "Social Links",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div>
                    <button
                        onClick={() =>
                            handleAcceptRequest(
                                row.original._id,
                                row.original.name
                            )
                        }
                        className="btn btn-xs border border-green-500 hover:border-green-500 bg-green-100 hover:bg-green-200"
                    >
                        Accept
                    </button>
                </div>
            ),
            header: "Action",
        }),
        columnHelper.display({
            cell: ({ row }) => (
                <div>
                    <button
                        onClick={() =>
                            handleRejectRequest(
                                row.original._id,
                                row.original.name
                            )
                        }
                        className="btn btn-xs border border-red-500 hover:border-red-500 bg-red-100 hover:bg-red-200"
                    >
                        Reject
                    </button>
                </div>
            ),
            header: "Action",
        }),
    ];

    const data = useMemo(() => clubJoinRequests || [], [clubJoinRequests]);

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
            {clubJoinRequests.length > 0 ? (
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
                <div className="w-full h-[80vh] flex flex-col justify-center items-center">
                    <div className="w-44">
                        <Lottie animationData={noDataAnimation} />
                    </div>{" "}
                    <h1 className="text-3xl font-bold">No Requests Found</h1>
                </div>
            )}
        </div>
    );
};

export default JoinRequests;
