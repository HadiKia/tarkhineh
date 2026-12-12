"use client";

import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import OrdersTable from "@/components/features/orders/admin/OrdersTable";
import OrdersTableSkeleton from "@/components/features/orders/admin/OrdersTableSkeleton";
import { useGetAdminPayments } from "@/hooks/usePayment";

export default function AdminOrdersPage() {
  const { data, isPending, isError, refetch } = useGetAdminPayments();
  const payments = data?.payments ?? [];

  return (
    <div className="relative">
      <DashboardHeader title="سفارشات" />

      {isPending && !data ? (
        <OrdersTableSkeleton />
      ) : isError && !data ? (
        <ErrorState
          title="دریافت سفارش‌ها انجام نشد"
          onRetry={() => refetch()}
        />
      ) : payments.length > 0 ? (
        <OrdersTable payments={payments} />
      ) : (
        <EmptyState title="هنوز هیچ سفارشی ثبت نشده است." />
      )}
    </div>
  );
}
