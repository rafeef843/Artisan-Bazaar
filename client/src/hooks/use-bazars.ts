import { useQuery } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

// GET /api/bazars
export function useBazars() {
  return useQuery({
    queryKey: [api.bazars.list.path],
    queryFn: async () => {
      const res = await fetch(api.bazars.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch bazars');
      return api.bazars.list.responses[200].parse(await res.json());
    },
  });
}
