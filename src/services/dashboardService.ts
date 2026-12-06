import type { AdminDashboardSummary } from "@/types";
import http from "./httpService";

export function getAdminDashboardSummary() {
  return http
    .get<{ data: AdminDashboardSummary }>("/admin/dashboard/summary")
    .then(({ data }) => data.data);
}
