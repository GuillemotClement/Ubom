import { Button } from '@/components/ui/button';
import type { HubMember } from '@/features/hubs/hub.schema';

type HubDeleteProps = {
  members: HubMember[];
  onDelete: () => void;
};

export function HubDelete({ members, onDelete }: HubDeleteProps) {
  return (
    <div className="p-5 border border-destructive rounded flex justify-between items-center bg-red-100">
      <div className="">
        <h2 className="text-destructive font-bold text-xl mb-2">
          Supprimer le foyer
        </h2>
        {members.length > 1 && (
          <p className="italic">
            Suppression impossible: le foyer contiens plusieurs membres, et
            aucune n'est désigner comme successeur.
          </p>
        )}
      </div>

      <div className="">
        {/* TODO: afficher uniquement si member == 1 et si un  successeur est designer et si user est proprietaire */}
        {members.length === 1}
        <Button variant="destructive" onClick={onDelete}>
          Supprimer
        </Button>
      </div>
    </div>
  );
}
