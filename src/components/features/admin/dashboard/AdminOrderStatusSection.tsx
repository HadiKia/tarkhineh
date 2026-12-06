import Link from "next/link";
import {
  ArrowLeft2,
  Box,
  Location,
  TickCircle,
  TruckFast,
  type Icon,
} from "iconsax-reactjs";

import { Button } from "@/components/ui/button";
import { orderStatusLabels } from "@/constants/orders";
import type { OrderStatus } from "@/types";
import { formatPrice } from "@/utils/numberFormatter";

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

export default function AdminOrderStatusSection({
  orderStatusCounts,
}: {
  orderStatusCounts: Record<OrderStatus, number>;
}) {
  return (
    <section aria-labelledby="order-status-title">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3
          id="order-status-title"
          className="text-sm font-bold text-gray-8 lg:text-base"
        >
          وضعیت سفارش‌ها
        </h3>

        <Button type="button" variant="link" asChild className="gap-0.5! text-xs!">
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
            className="grid place-items-center rounded-lg border border-gray-3 bg-white p-4"
          >
            <Icon className={`mb-3 size-6 lg:size-7 ${className}`} />
            <p className="mb-1 text-xs text-gray-7 lg:text-sm">
              {orderStatusLabels[status]}
            </p>
            <p className="text-lg font-bold text-gray-8">
              {formatPrice(orderStatusCounts[status])}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
