import { useHubs } from "@/features/hubs/hub.queries";
import DisplayEmptyList from "./DisplayEmptyList";
import DisplayList from "./DisplayList";
import { handleError } from "@/helpers/axiosError";
import { Button } from "@/components/ui/button";

export default function HubListContent() {
  const { data: hubs, isPending, isError, error, refetch } = useHubs();

  // TODO: create a component for the loading
  if (isPending) {
    return <p>Chargement des foyers</p>;
  }

  // TODO: create a composant for error
  if (isError) {
    return (
      <div className="" role="alert">
        <p>{handleError(error)}</p>
        <Button onClick={() => refetch()}>Réessayer</Button>
      </div>
    );
  }

  if (hubs.length === 0) return <DisplayEmptyList />;

  return <DisplayList hubs={hubs} />;
}
