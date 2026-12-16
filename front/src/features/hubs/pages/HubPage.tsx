import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link } from "react-router";
import { useHubs } from "../hub.queries";
import HubList from "../components/HubList";

export default function HubPage() {
  return (
    <div className="">
      <div className="">
        <h1>Mes foyers</h1>
        <Button>
          <Plus />
          <Link to="/hubs/new">Nouveau</Link>
        </Button>
      </div>

      <HubList />
    </div>
  );
}
