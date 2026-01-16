import { useQuery } from "@tanstack/react-query";
// import { api } from "@shared/routes";

export function useAdRevenue(page: number = 1, pageSize: number = 10) {
  return useQuery({
    queryKey: ["/api/ad-revenue", page, pageSize],
    queryFn: async () => {
      // Hardcoded data for demonstration
      const hardcodedData = {
        items: [
          { id: 1, date: '2023-10-01', currency: 'INR', amount: '1500.00' },
          { id: 2, date: '2023-10-02', currency: 'INR', amount: '2000.00' },
          { id: 3, date: '2023-10-03', currency: 'INR', amount: '1800.00' },
          { id: 4, date: '2023-10-04', currency: 'INR', amount: '2200.00' },
          { id: 5, date: '2023-10-05', currency: 'INR', amount: '1900.00' },
          { id: 6, date: '2023-10-06', currency: 'INR', amount: '2100.00' },
          { id: 7, date: '2023-10-07', currency: 'INR', amount: '1700.00' },
          { id: 8, date: '2023-10-08', currency: 'INR', amount: '2300.00' },
          { id: 9, date: '2023-10-09', currency: 'INR', amount: '1600.00' },
          { id: 10, date: '2023-10-10', currency: 'INR', amount: '2400.00' },
          { id: 11, date: '2023-10-11', currency: 'INR', amount: '2000.00' },
          { id: 12, date: '2023-10-12', currency: 'INR', amount: '1800.00' },
          { id: 13, date: '2023-10-13', currency: 'INR', amount: '2200.00' },
          { id: 14, date: '2023-10-14', currency: 'INR', amount: '1900.00' },
          { id: 15, date: '2023-10-15', currency: 'INR', amount: '2100.00' },
          { id: 16, date: '2023-10-16', currency: 'INR', amount: '1700.00' },
          { id: 17, date: '2023-10-17', currency: 'INR', amount: '2300.00' },
          { id: 18, date: '2023-10-18', currency: 'INR', amount: '1600.00' },
          { id: 19, date: '2023-10-19', currency: 'INR', amount: '2400.00' },
          { id: 20, date: '2023-10-20', currency: 'INR', amount: '2000.00' },
          { id: 21, date: '2023-10-21', currency: 'INR', amount: '1800.00' },
          { id: 22, date: '2023-10-22', currency: 'INR', amount: '2200.00' },
          { id: 23, date: '2023-10-23', currency: 'INR', amount: '1900.00' },
        ],
        total: 23
      };
      return { data: hardcodedData };
    },
  });
}

export function useSubscriptionMetrics() {
  return useQuery({
    queryKey: ["/api/subscriptions/metrics"],
    queryFn: async () => {
      const res = await fetch("/api/subscriptions/metrics", { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch subscription metrics");
      return { data: await res.json() };
    },
  });
}

export function useRecentSubscriptions(page: number = 1, pageSize: number = 10) {
  return useQuery({
    queryKey: ["/api/subscriptions/recent", page, pageSize],
    queryFn: async () => {
      const queryParams = new URLSearchParams({ 
        page: page.toString(), 
        pageSize: pageSize.toString() 
      });
      const url = `/api/subscriptions/recent?${queryParams.toString()}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch recent subscriptions");
      return { data: await res.json() };
    },
  });
}
