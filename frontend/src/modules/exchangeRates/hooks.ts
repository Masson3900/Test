import { useQuery } from "@tanstack/react-query";
import { getUsdRate } from "./api";

export function useUsdRate() {
  return useQuery({
    queryKey: ["usd-rate"],
    queryFn: getUsdRate,
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 24 * 60 * 60 * 1000,
    retry: 0,
  });
}
