"use client";

import Link from "next/link";
import {
  ArrowLeft2,
  Box,
  Category2,
  DiscountShape,
  Location,
  Profile2User,
  Refresh2,
  Shop,
  TickCircle,
  TruckFast,
  Wallet2,
  type Icon,
} from "iconsax-reactjs";

import DashboardHeader from "@/components/layouts/dashboard/DashboardHeader";
import { Button } from "@/components/ui/button";
import { orderStatusLabels } from "@/constants/orders";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import type { AdminDashboardCounts, OrderStatus } from "@/types";
import { formatPrice, toPersianDigits } from "@/utils/numberFormatter";

type SummaryCardConfig = {
  key: keyof AdminDashboardCounts;
  title: string;
  href: string;
  Icon: Icon;
};

const summaryCardConfigs: SummaryCardConfig[] = [
  { key: "orders", title: "سفارش‌ها", href: "/admin/orders", Icon: Wallet2 },
  { key: "products", title: "محصولات", href: "/admin/products", Icon: Shop },
  {
    key: "categories",
    title: "دسته‌بندی‌ها",
    href: "/admin/categories",
    Icon: Category2,
  },
  { key: "users", title: "کاربران", href: "/admin/users", Icon: Profile2User },
  {
    key: "branches",
    title: "شعبه‌ها",
    href: "/admin/branches",
    Icon: Location,
  },
  {
    key: "coupons",
    title: "کدهای تخفیف",
    href: "/admin/coupons",
    Icon: DiscountShape,
  },
];

const orderStatusConfigs: Array<{
  status: OrderStatus;
  Icon: Icon;
  className: string;
}> = [
  { status: "PREPARING", Icon: Box, className: "text-warning" },
  {
    status: "OUT_FOR_DELIVERY",
    Icon: TruckFast,
    className: "text-gray-7",
  },
  {
    status: "READY_FOR_PICKUP",
    Icon: Location,
    className: "text-success",
  },
  { status: "DELIVERED", Icon: TickCircle, className: "text-success" },
];

function SummaryCard({
  card,
  value,
}: {
  card: SummaryCardConfig;
  value: number;
}) {
  const { Icon } = card;

  return (
    <Link
      href={card.href}
      className="flex items-center gap-3 rounded-lg border border-gray-3 bg-white p-4 transition-colors duration-300 ease-linear hover:border-primary focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-tint-1 text-primary">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-gray-7">{card.title}</span>
        <span className="block text-lg font-bold text-gray-8">
          {toPersianDigits(value)}
        </span>
      </span>
    </Link>
  );
}

export default function AdminDashboard() {
  const { data, isLoading, isError, refetch } = useAdminDashboard();

  return (
    <div>
      <DashboardHeader title="داشبورد مدیریت" />

      {isLoading ? (
        <p className="py-10 text-center text-sm text-gray-7">
          در حال بارگذاری...
        </p>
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
          <section aria-labelledby="dashboard-summary-title">
            <h3
              id="dashboard-summary-title"
              className="mb-3 text-sm lg:text-base font-bold text-gray-8"
            >
              خلاصه عملکرد
            </h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {summaryCardConfigs.map((card) => (
                <SummaryCard
                  key={card.key}
                  card={card}
                  value={data.counts[card.key]}
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="order-status-title">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3
                id="order-status-title"
                className="text-sm lg:text-base font-bold text-gray-8"
              >
                وضعیت سفارش‌ها
              </h3>

              <Button
                type="button"
                variant="link"
                asChild
                className="gap-0.5! text-xs!"
              >
                <Link href="/admin/orders">
                  مشاهده همه
                  <ArrowLeft2 className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {orderStatusConfigs.map(({ status, Icon, className }) => (
                <div
                  key={status}
                  className="rounded-lg border border-gray-3 bg-white p-4 grid place-items-center"
                >
                  <Icon className={`mb-3 size-6 lg:size-7 ${className}`} />
                  <p className="text-xs lg:text-sm text-gray-7 mb-1">
                    {orderStatusLabels[status]}
                  </p>
                  <p className="text-lg font-bold text-gray-8">
                    {formatPrice(data.orderStatusCounts[status])}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
