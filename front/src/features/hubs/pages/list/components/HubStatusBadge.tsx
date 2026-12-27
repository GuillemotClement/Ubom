import type { HubStatus } from '@/features/hubs/hub.schema';
import type { BadgeVariant } from './HubRoleBadge';
import { Badge } from '@/components/ui/badge';

const STATUS_VARIAMT: Record<HubStatus, BadgeVariant> = {
  'En attente': 'secondary',
  Valider: 'success',
  Refuser: 'destructive',
};

type HubStatusBadgeProps = {
  status: HubStatus;
};

export function HubStatusBadge({ status }: HubStatusBadgeProps) {
  return <Badge variant={STATUS_VARIAMT[status]}>{status}</Badge>;
}
