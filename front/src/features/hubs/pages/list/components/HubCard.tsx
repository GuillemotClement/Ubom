import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { firstLetterUppercase } from '@/helpers/utils';
import { Badge } from '@/components/ui/badge';
import type { Hub } from '@/features/hubs/hub.schema';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { useSetIsPrincipalHub } from '@/features/hubs/hub.queries';
import { InitialAvatar } from '@/components/shared/InitialAvatar';
import { HubRoleBadge } from './HubRoleBadge';
import { HubStatusBadge } from './HubStatusBadge';

type HubCardProps = {
  hub: Hub;
};
export function HubCard({ hub }: HubCardProps) {
  const { mutate: setPrincipal, isError, isPending } = useSetIsPrincipalHub();

  return (
    <Card role="article" aria-label={hub.name}>
      <CardHeader>
        <div className="flex gap-x-3 items-center mb-4">
          <InitialAvatar text={firstLetterUppercase(hub.name)} />
          <div className="">
            <CardTitle>{hub.name}</CardTitle>
            <CardDescription>
              {hub.city}, {hub.country}
            </CardDescription>
          </div>
          {hub.isPrincipal && <Badge>Principal</Badge>}
        </div>

        <div className="flex gap-x-3 mb-5">
          <HubRoleBadge role={hub.role} />
          {hub.isOwner && <Badge>Propriétaire</Badge>}
          <HubStatusBadge status={hub.status} />
        </div>
        <div className="flex justify-end gap-x-4">
          {!hub.isPrincipal && (
            <Button onClick={() => setPrincipal(hub.id)} disabled={isPending}>
              Définir comme principal
            </Button>
          )}

          {/* TODO: ajouter le nombres de membres dans le foyer */}
          <Button>
            <Link to={`/hubs/detail/${hub.id}`}>Détails</Link>
          </Button>
        </div>

        {isError && (
          <p role="alert" className="text-sm text-destructive">
            Impossible de modifier le foyer
          </p>
        )}
      </CardHeader>
    </Card>
  );
}
