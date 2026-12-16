import { skipToken, useQuery } from "@tanstack/react-query";
import { hubService } from "./hub.service";

export const hubKey = ["hubs"] as const;

export const useHubs = () => {
  return useQuery({
    queryKey: hubKey,
    queryFn: () => hubService.list(),
  });
};

export const hubKeyDetail = ["hub"] as const;
export const useHubDetail = (hubId: string | undefined) => {
  return useQuery({
    queryKey: hubKeyDetail,
    queryFn: hubId ? () => hubService.details(hubId) : skipToken,
  });
};
