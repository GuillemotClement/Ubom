import { useParams } from 'react-router';
import { useHubDetail } from '../../hub.queries';
import { Button } from '@/components/ui/button';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { BackButton } from './components/BackButton';
import { hubRoleSchema } from '../../hub.schema';
import { HubHeaderDetail } from './components/HubHeaderDetail';
import { HubListUserWaiting } from './components/HubListUserWaiting';
import { HubMemberList } from './components/HubMemberList';

export function HubDetailPage() {
  const { id } = useParams();

  {
    /*TODO: implémenter le refus*/
  }
  const handleReject = () => {
    alert("Refuse l'utilisateur");
  };

  {
    /*TODO: implémenter l'acceptation*/
  }
  const handleAccept = () => {
    alert("Accepte l'utilisateur");
  };

  // TODO: implémenter un ErrorBundary pour catch l'erreur
  if (!id) {
    throw new Error('hub id is not found');
  }

  const { data: hub, isPending, isError } = useHubDetail(id);

  // TODO: créer un composant HubDisplayError
  if (isError) {
    console.log(isError);
    return <div className="">Error serveur</div>;
  }
  // TODO: créer un composant HubDisplayPending
  if (isPending) {
    return <div className="">Chargement des données</div>;
  }

  // TODO: créer un composant HubDisplayEmpty
  if (!hub) {
    return <div className="">Aucune données</div>;
  }

  const waitingMember = hub.members.filter(
    (member) => member.status === 'En attente',
  );

  // const acceptedMember = hub.members.filter(
  //   (member) => member.status === 'Valider',
  // );

  // const deletedMember = hub.members.filter(
  //   (member) => member.status === 'Refuser',
  // );

  const members = hub.members;

  return (
    <div>
      <BackButton link="/hubs" />
      <HubHeaderDetail hub={hub} />

      {hub.role === hubRoleSchema.enum.Administrateur &&
        waitingMember.length > 0 && (
          <HubListUserWaiting
            members={waitingMember}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        )}

      {/* MAIN body */}
      {/*TODO: créer un composant réutilisable pour les "Container" pour garde un style coherent sur toutes les pages */}
      <div className="mb-5 bg-primary-foreground p-5 rounded shadow">
        <div className="flex mb-5 gap-x-4 rounded">
          {/* MEMBERS */}
          <HubMemberList members={hub.members} />
          <div className="flex-1 flex flex-col gap-y-4">
            {/* ADRESSE */}
            {/*TODO: créer un composant pour l'affichage de l'adresse*/}
            <div className="p-5 border flex-1 rounded">
              <h2 className="font-bold mb-2 text-xl">Adresse</h2>
              <p className="font-bold">{hub.street}</p>
              <p className="font-bold">{hub.city}</p>
              <p className="font-bold">{hub.country}</p>
            </div>

            {/* TODO: créer un composant */}
            {/* Cle d'invitation */}
            <div className="p-5 border rounded flex-1">
              <h2 className="font-bold mb-2">Inviter une personne</h2>
              <p className="mb-2">
                Envoie la clé du foyer à la personne. Elle pourra demande à le
                rejoindre
              </p>
              <div className="text-center w-full flex justify-center">
                <Dialog>
                  <DialogTrigger render={<Button>Afficher la clé</Button>} />
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Code d'invitation</DialogTitle>
                      <DialogDescription>
                        Ce code permet à un un utilisateur de rejoindre votre
                        foyer
                      </DialogDescription>
                    </DialogHeader>

                    <div className="">
                      <p>{hub.invitationKey}</p>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TODO: utiliser le composant réutilisable pour les composants */}
      <div className="p-5 border border-destructive rounded flex justify-between items-center bg-red-100">
        {/* TODO: uniquement visible par le proprietaire */}
        <div className="">
          <h2 className="text-destructive font-bold text-xl mb-2">
            Supprimer le foyer
          </h2>
          {/* TODO: affiche le message seulement si plusieurs membres accepter dans le foyer */}
          {members.length > 1 && (
            <p className="italic">
              Suppression impossible: le foyer contiens plusieurs membres, et
              aucune n'est désigner comme successeur.
            </p>
          )}
        </div>

        <div className="">
          {/* TODO: afficher uniquement si member == 1 et si un  successeur est designer et si user est proprietaire */}
          <Button variant="destructive">Supprimer</Button>
          {/* TODO: afficher > 1 membre et si aucun successeur est designer */}
          <Button>Désigner un successeur</Button>
        </div>
      </div>
    </div>
  );
}

// TODO: à faire à la prochaine session
//
// 1. HubDetailPage.tsx : supprimer userIsOwner et userIsAdmin
//    - l'API calcule déjà ces infos pour l'utilisateur connecté : hub.role et hub.isOwner
//    - userIsOwner est faux : retourne true pour tous les membres, pas seulement le propriétaire
//    - userIsAdmin peut planter : find() peut retourner undefined
//    - user.email peut planter : user vaut undefined (chargement) ou null (non connecté)
//    - les remplacer par deux constantes, après les return anticipés :
//        isHubAdmin        -> à partir de hub.role
//        canReviewRequests -> admin du foyer ET au moins une demande en attente
//    - garder useMe() uniquement pour reconnaître sa propre ligne dans la liste des membres
//
// 2. HubListUserWaiting.tsx : onReject et onAccept doivent indiquer quel membre est concerné
//    - ajouter un paramètre à la signature et adapter les onClick
//
// 3. HubListUserWaiting.tsx : ajouter une key sur la div du .map() (idem pour la liste des membres ici)
//
// 4. HubHeaderDetail.tsx : importer Link depuis react-router, et non lucide-react
//
// 5. HubDetailPage.tsx : hors du JSX, remplacer { /* TODO */ } par // TODO: ...
//
// 6. Ajouter l'id du membre dans la réponse API, puis comparer les id au lieu des emails
//    - api : hubMembersCols (hubs.repository.ts) et HubMember (hubs.model.ts)
//    - front : HubMember (hub.schema.ts)
