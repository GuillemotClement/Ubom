import { Badge } from '@/components/ui/badge';
import type { HubRole } from '@/features/hubs/hub.schema';

type HubRoleBadgeProps = {
  role: HubRole;
};

export function HubRoleBadge({ role }: HubRoleBadgeProps) {
  return <Badge>{role}</Badge>;
}
