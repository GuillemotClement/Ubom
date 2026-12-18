import { Badge } from "@/components/ui/badge";
import type { HubRole } from "@/features/hubs/hub.schema";
import type { ComponentProps } from "react";

export type BadgeVariant = ComponentProps<typeof Badge>["variant"];

const ROLE_VARIAMT: Record<HubRole, BadgeVariant> = {
  Membre: "secondary",
  Administrateur: "default",
};

type HubBagdeRoleProps = {
  role: HubRole;
};

export default function HubBadgeRole({ role }: HubBagdeRoleProps) {
  return <Badge variant={ROLE_VARIAMT[role]}>{role}</Badge>;
}
