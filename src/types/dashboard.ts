import type { OrderStatus } from "./payment";

export type AdminDashboardCounts = {
  products: number;
  categories: number;
  users: number;
  branches: number;
  coupons: number;
  orders: number;
};

export type AdminDashboardSummary = {
  counts: AdminDashboardCounts;
  orderStatusCounts: Record<OrderStatus, number>;
};
