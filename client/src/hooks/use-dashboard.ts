import { useQuery } from "@tanstack/react-query";
// import { api } from "@shared/routes";

export function useDashboardMetrics(month?: string, year?: string) {
  const queryParams = new URLSearchParams();
  if (month) queryParams.append("month", month);
  if (year) queryParams.append("year", year);

  const queryKey = ["/api/dashboard/metrics", month, year];

  return useQuery({
    queryKey,
    queryFn: async () => {
      // Hardcoded data for testing
      return {
        adRevenueMonth: 150000,
        subscriptionRevenueMonth: 250000,
        totalUsers: 5000
      };
    },
  });
}
