import { useQuery } from "@tanstack/react-query";

import { getAdminDashboardSummary } from "@/services/dashboardService";
import type { AdminDashboardSummary } from "@/types";

export const adminDashboardQueryKeys = {
  all: ["admin-dashboard"] as const,
  summary: () => [...adminDashboardQueryKeys.all, "summary"] as const,
};

export const useAdminDashboard = () =>
  useQuery<AdminDashboardSummary>({
    queryKey: adminDashboardQueryKeys.summary(),
    queryFn: getAdminDashboardSummary,
    refetchOnWindowFocus: true,
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
