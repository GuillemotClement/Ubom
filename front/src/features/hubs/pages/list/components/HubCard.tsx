import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import type { Hub } from "@/features/hubs/hub.model";

type HubCardProps = {
  hub: Hub;
};
export default function HubCard({ hub }: HubCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{hub.name}</CardTitle>
        <CardDescription>
          {hub.city}, {hub.country}, {hub.street}
        </CardDescription>
        <CardAction>
          <Button>
            <Link to={`/hubs/detail/${hub.id}`}>Détails</Link>
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
