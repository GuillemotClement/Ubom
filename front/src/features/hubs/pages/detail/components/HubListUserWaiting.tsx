import { InitialAvatar } from '@/components/shared/InitialAvatar';
import { Button } from '@/components/ui/button';
import { type HubMember } from '@/features/hubs/hub.schema';
import { displayDateFrenchFormat } from '@/helpers/date';
import { firstLetterUppercase } from '@/helpers/utils';

type HubListUserWaitingProps = {
  members: HubMember[];
  onReject: () => void;
  onAccept: () => void;
};

export function HubListUserWaiting({
  members,
  onReject,
  onAccept,
}: HubListUserWaitingProps) {
  return (
    <section
      aria-label="Demandes en attente"
      className="my-4 bg-orange-100 p-5 rounded shadow border border-orange-200 flex flex-col gap-y-3"
    >
      {members.map((member) => (
        <div
          className="flex justify-between items-center gap-y-5 border border-orange-300 p-4 rounded-2xl"
          key={member.email}
        >
          <div className="flex gap-x-5 items-center">
            {/*TODO: corriger le composant pour utiliser des variants au lieu de passer toutes les classes + taille*/}
            <InitialAvatar
              text={firstLetterUppercase(member.email)}
              bgColor="bg-orange-200"
              borderColor="border border-orange-300"
              textColor="text-orange-500"
            />
            <div className="">
              <p className="font-bold">{member.email}</p>
              <p>
                {/*TODO: récupérer la date de demande a rejoindre le foyer*/}
                Demande à rejoindre le foyer depuis le{' '}
                <span className="font-bold">
                  {displayDateFrenchFormat(member.addedAt)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex gap-x-3">
            {/*TODO: implémenter le refus*/}
            <Button variant="destructive" onClick={onReject}>
              Refuser
            </Button>
            {/*TODO: implémenter l'acceptation*/}
            <Button onClick={onAccept}>Accepter</Button>
          </div>
        </div>
      ))}
    </section>
  );
}
