import type { HubDetail } from '@/features/hubs/hub.schema';
import { HubRoleBadge } from './HubRoleBadge';
import { HubOwnerBadge } from './HubOwnerBadge';
import { HubPrincipalBadge } from './HubPrincipalBadge';
import { Button } from '@/components/ui/button';
import { Link, Pencil } from 'lucide-react';
import { InitialAvatar } from '@/components/shared/InitialAvatar';
import { firstLetterUppercase } from '@/helpers/utils';

type HubHeaderDetailProps = {
  hub: HubDetail;
};

export function HubHeaderDetail({ hub }: HubHeaderDetailProps) {
  return (
    <div className="mb-5 bg-primary-foreground p-5 rounded shadow flex items-center justify-between">
      <div className="flex gap-x-5 items-center">
        <InitialAvatar text={firstLetterUppercase(hub.name)} />

        <div>
          <h1 className="text-3xl font-bold mb-2">{hub.name}</h1>
          <div className="flex gap-x-4">
            <HubRoleBadge role={hub.role} />
            {hub.isOwner && <HubOwnerBadge />}
            {hub.isPrincipal && <HubPrincipalBadge />}
          </div>
        </div>
      </div>

      {/*FIXME: bug sur les boutons*/}
      <Button>
        <Pencil />
        {/*TODO: ajouter le lien */}
        <Link to="">Modifier</Link>
      </Button>
    </div>
  );
}
