import type { HubDetail } from '@/features/hubs/hub.schema';

type HubAdressProps = {
  hub: HubDetail;
};

export function HubAdress({ hub }: HubAdressProps) {
  return (
    <div className="p-5 border flex-1 rounded">
      <h2 className="font-bold mb-2 text-xl">Adresse</h2>
      <p className="font-bold">{hub.street}</p>
      <p className="font-bold">{hub.city}</p>
      <p className="font-bold">{hub.country}</p>
    </div>
  );
}
