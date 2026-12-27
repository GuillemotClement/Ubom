import { useHubs } from '@/features/hubs/hub.queries';
import { handleError } from '@/helpers/axiosError';
import { Button } from '@/components/ui/button';
import { HubEmptyList } from './HubEmptyList';
import { HubList } from './HubList';

export function HubListContent() {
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

  if (hubs.length === 0) return <HubEmptyList />;

  return <HubList hubs={hubs} />;
}
