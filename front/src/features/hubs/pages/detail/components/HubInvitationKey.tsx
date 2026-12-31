import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type HubInvitationKeyProps = {
  invitationKey: string;
};

export function HubInvitationKey({ invitationKey }: HubInvitationKeyProps) {
  return (
    <div className="p-5 border rounded flex-1">
      <h2 className="font-bold mb-2">Inviter une personne</h2>
      <p className="mb-2">
        Envoie la clé du foyer à la personne. Elle pourra demande à le rejoindre
      </p>
      <div className="text-center w-full flex justify-center">
        <Dialog>
          <DialogTrigger render={<Button>Afficher la clé</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Code d'invitation</DialogTitle>
              <DialogDescription>
                Ce code permet à un un utilisateur de rejoindre votre foyer
              </DialogDescription>
            </DialogHeader>

            <div className="">
              <p>{invitationKey}</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
