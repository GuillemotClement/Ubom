import type { Hub } from '@/features/hubs/hub.schema';
import { HubCard } from './HubCard';

type HubListProps = {
  hubs: Hub[];
};

export function HubList({ hubs }: HubListProps) {
  return (
    <div className="grid grid-cols-4 gap-6">
      {hubs.map((hub) => (
        <HubCard key={hub.id} hub={hub} />
      ))}
    </div>
  );
}
