"use client";

import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import UsersTable from "@/components/features/users/admin/UsersTable";
import UsersTableSkeleton from "@/components/features/users/admin/UsersTableSkeleton";
import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import { useGetUsers } from "@/hooks/useUsers";

export default function AdminUsersPage() {
  const { data, isPending, isError, refetch } = useGetUsers();
  const users = data?.users ?? [];

  return (
    <div className="relative">
      <DashboardHeader title="کاربران" />

      {isPending && !data ? (
        <UsersTableSkeleton />
      ) : isError && !data ? (
        <ErrorState
          title="دریافت کاربران انجام نشد"
          onRetry={() => refetch()}
        />
      ) : users.length > 0 ? (
        <UsersTable users={users} />
      ) : (
        <EmptyState title="هنوز هیچ کاربری ثبت نشده است." />
      )}
    </div>
  );
}
