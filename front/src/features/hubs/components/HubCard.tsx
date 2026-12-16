import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Hub } from "../hub.schema";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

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
            <Link to={`/hubs/${hub.id}`}>Détails</Link>
          </Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
