import { useQuery } from "@tanstack/react-query";
import { hubService } from "./hub.service";

export const hubKey = ["hubs"] as const;

export const useHubs = () => {
  return useQuery({
    queryKey: hubKey,
    queryFn: () => hubService.list(),
  });
};
