"use client";

import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";

import ImageWithFallback from "@/components/common/ImageWithFallback";
import { Button } from "@/components/ui/button";
import type { User, UserRole } from "@/types";
import { formatDate } from "@/utils/numberFormatter";
import { Trash } from "iconsax-reactjs";
import DeleteUserModal from "./DeleteUserModal";

const roleBadgeStyles: Record<UserRole, string> = {
  ADMIN: "bg-primary text-white",
  USER: "bg-secondary text-primary",
};

const roleLabels: Record<UserRole, string> = {
  ADMIN: "مدیر",
  USER: "کاربر",
};

function UserDeleteAction({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        className="p-1"
        onClick={() => setOpen(true)}
      >
        <Trash className="size-5" />
      </Button>
      <DeleteUserModal
        open={open}
        onClose={() => setOpen(false)}
        userId={userId}
      />
    </>
  );
}

type UsersTableProps = {
  users: User[];
};

const UsersTable = ({ users }: UsersTableProps) => {
  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
        accessorKey: "avatarUrl",
        header: "آواتار",
        size: 40,
        cell: ({ row }) => {
          return (
            <div className="relative mx-auto size-10 overflow-hidden rounded-full">
              <ImageWithFallback
                src={row.original.avatarUrl}
                fallbackSrc="/images/dashboard/profile.png"
                alt={row.original.name ?? row.original.phoneNumber}
                fill
                className="object-cover"
                sizes="40px"
              />
            </div>
          );
        },
      },
      {
        accessorKey: "name",
        header: "نام",
        size: 120,
        cell: ({ getValue }) => (
          <span className="text-sm font-medium text-gray-8 break-all line-clamp-3">
            {(getValue<string | undefined>() ?? "-") || "-"}
          </span>
        ),
      },
      {
        accessorKey: "phoneNumber",
        header: "شماره موبایل",
        size: 80,
        cell: ({ getValue }) => (
          <span className="text-xs text-gray-7">{getValue<string>()}</span>
        ),
      },
      {
        accessorKey: "email",
        header: "ایمیل",
        size: 140,
        cell: ({ getValue }) => (
          <span className="text-xs text-gray-7 break-all">
            {(getValue<string | undefined>() ?? "-") || "-"}
          </span>
        ),
      },
      {
        accessorKey: "role",
        header: "نقش",
        size: 70,
        cell: ({ getValue }) => {
          const role = getValue<UserRole>();
          return (
            <span
              className={`rounded-lg px-2 py-1 text-xs font-medium ${roleBadgeStyles[role]}`}
            >
              {roleLabels[role]}
            </span>
          );
        },
      },
      {
        accessorKey: "createdAt",
        header: "تاریخ ایجاد",
        size: 80,
        cell: ({ getValue }) => (
          <span className="text-xs text-gray-7">
            {formatDate(getValue<string>())}
          </span>
        ),
      },
       {
        accessorKey: "updatedAt",
        header: "اخرین تغییر",
        size: 80,
        cell: ({ getValue }) => (
          <span className="text-xs text-gray-7">
            {formatDate(getValue<string>())}
          </span>
        ),
      },
      {
        id: "delete",
        header: "حذف",
        size: 60,
        cell: ({ row }) => <UserDeleteAction userId={row.original._id} />,
      },
    ],
    [],
  );

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-hidden rounded-lg bg-background">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="min-w-full w-max">
          <thead className="bg-gray-2">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="p-2 py-3.75 text-xs font-semibold text-gray-7"
                    style={{ width: header.getSize() }}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="border-t border-gray-3 transition-colors hover:bg-gray-1"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="p-2 text-center">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
