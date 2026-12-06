"use client";

import { Refresh2 } from "iconsax-reactjs";

import AdminDashboardSkeleton from "./AdminDashboardSkeleton";
import AdminOrderStatusSection from "./AdminOrderStatusSection";
import AdminSummarySection from "./AdminSummarySection";
import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import { Button } from "@/components/ui/button";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function AdminDashboard() {
  const { data, isLoading, isError, refetch } = useAdminDashboard();

  return (
    <div>
      <DashboardHeader title="داشبورد مدیریت" />

      {isLoading ? (
        <AdminDashboardSkeleton />
      ) : isError || !data ? (
        <div className="flex flex-col items-center gap-4 py-10 text-center">
          <p className="text-sm text-gray-7">
            دریافت اطلاعات داشبورد انجام نشد.
          </p>
          <Button variant="outline" onClick={() => refetch()}>
            <Refresh2 className="size-4" />
            تلاش مجدد
          </Button>
        </div>
      ) : (
        <div className="space-y-6 lg:space-y-8">
          <AdminSummarySection counts={data.counts} />
          <AdminOrderStatusSection orderStatusCounts={data.orderStatusCounts} />
        </div>
      )}
    </div>
  );
}
