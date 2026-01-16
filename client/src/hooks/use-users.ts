import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import { api, buildUrl, type UserStatusUpdateRequest } from "@shared/routes";

export interface User {
  id: number;
  name: string;
  email: string;
  signupDate: string;
  status: string;
}

export interface UsersListResponse {
  items: User[];
  total: number;
}

export interface UserStatusUpdateRequest {
  id: number;
  status: string;
}

export function useUsersList(page: number = 1, pageSize: number = 10, search?: string) {
  return useQuery<UsersListResponse>({
    queryKey: ["/api/users/list", page, pageSize, search],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        pageSize: pageSize.toString(),
      });
      if (search) queryParams.append("search", search);

      const url = `/api/users/list?${queryParams.toString()}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch users");
      return await res.json();
    },
  });
}

export function useUpdateUserStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: UserStatusUpdateRequest) => {
      const url = `/api/users/${id}/status`;
      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to update user status");
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users/list"] });
    },
  });
}
