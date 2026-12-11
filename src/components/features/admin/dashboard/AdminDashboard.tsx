"use client";

import ErrorState from "@/components/common/ErrorState";
import AdminDashboardSkeleton from "./AdminDashboardSkeleton";
import AdminOrderStatusSection from "./AdminOrderStatusSection";
import AdminSummarySection from "./AdminSummarySection";
import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function AdminDashboard() {
  const { data, isLoading, isError, refetch } = useAdminDashboard();

  return (
    <div>
      <DashboardHeader title="داشبورد مدیریت" />

      {isLoading ? (
        <AdminDashboardSkeleton />
      ) : isError || !data ? (
        <ErrorState
          title="دریافت اطلاعات داشبورد انجام نشد"
          onRetry={() => refetch()}
        />
      ) : (
        <div className="space-y-6 lg:space-y-8">
          <AdminSummarySection counts={data.counts} />
          <AdminOrderStatusSection orderStatusCounts={data.orderStatusCounts} />
        </div>
      )}
    </div>
  );
}
