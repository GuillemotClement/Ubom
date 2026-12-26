import type { HubStatus } from '@/features/hubs/hub.schema';
import type { BadgeVariant } from './HubBadgeRole';
import { Badge } from '@/components/ui/badge';

const STATUS_VARIAMT: Record<HubStatus, BadgeVariant> = {
  'En attente': 'secondary',
  Valider: 'success',
  Refuser: 'destructive',
};

type HubBadgeStatusProps = {
  status: HubStatus;
};

export default function HubBadgeStatus({ status }: HubBadgeStatusProps) {
  return <Badge variant={STATUS_VARIAMT[status]}>{status}</Badge>;
}
