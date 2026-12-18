import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { firstLetterUppercase } from "@/helpers/utils";
import BadgeIcon from "@/components/shared/BadgeIcon";
import { Badge } from "@/components/ui/badge";
import HubBadgeRole from "./HubBadgeRole";
import type { Hub } from "@/features/hubs/hub.schema";
import HubBadgeStatus from "./HubBadgeStatus";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Separator } from "@/components/ui/separator";

type HubCardProps = {
  hub: Hub;
};
export default function HubCard({ hub }: HubCardProps) {
  console.log(hub);

  return (
    <Card>
      <CardHeader>
        <div className="flex gap-x-3 items-center">
          <BadgeIcon text={firstLetterUppercase(hub.name)} />
          <div className="">
            <CardTitle>{hub.name}</CardTitle>
            <CardDescription>
              {hub.city}, {hub.country}
            </CardDescription>
          </div>
          {hub.isPrincipal && <Badge>{hub.isPrincipal}</Badge>}
        </div>

        <div className="flex gap-x-3">
          <HubBadgeRole role={hub.role} />
          {hub.isOwner && <Badge>Propriétaire</Badge>}
          <HubBadgeStatus status={hub.status} />
        </div>
        <Separator className="mt-5 mb-3" />
        <div className="flex justify-end">
          {/* TODO: ajouter le nombres de membres dans le foyer */}
          <Button>
            <Link to={`/hubs/detail/${hub.id}`}>Détails</Link>
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
}
