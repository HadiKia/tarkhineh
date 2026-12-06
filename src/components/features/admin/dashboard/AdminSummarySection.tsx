import Link from "next/link";
import {
  Category2,
  DiscountShape,
  Location,
  Profile2User,
  Shop,
  Wallet2,
  type Icon,
} from "iconsax-reactjs";

import type { AdminDashboardCounts } from "@/types";
import { toPersianDigits } from "@/utils/numberFormatter";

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

export default function AdminSummarySection({
  counts,
}: {
  counts: AdminDashboardCounts;
}) {
  return (
    <section aria-labelledby="dashboard-summary-title">
      <h3
        id="dashboard-summary-title"
        className="mb-3 text-sm font-bold text-gray-8 lg:text-base"
      >
        خلاصه عملکرد
      </h3>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {summaryCardConfigs.map((card) => (
          <SummaryCard key={card.key} card={card} value={counts[card.key]} />
        ))}
      </div>
    </section>
  );
}
