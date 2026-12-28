import { Link, useParams } from 'react-router';
import { useHubDetail } from '../../hub.queries';
import { Button } from '@/components/ui/button';
import { Baby, CircleX, Ellipsis, Pencil, UserRoundPen } from 'lucide-react';
import { firstLetterUppercase } from '@/helpers/utils';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { InitialAvatar } from '@/components/shared/InitialAvatar';
import { BackButton } from './components/BackButton';
import { PageTitle } from './components/PageTitle';
import { HubRoleBadge } from './components/HubRoleBadge';
import { HubOwnerBadge } from './components/HubOwnerBadge';
import { HubPrincipalBadge } from './components/HubPrincipalBadge';
import { displayDateFrenchFormat } from '@/helpers/date';
import {
  hubRoleSchema,
  hubStatusSchema,
  type HubRole,
  type HubStatus,
} from '../../hub.schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';

// permet de récupérer les valeurs de role et de status en ajoutant la valeur Tous
type StatusFilter = HubStatus | 'Tous';
type RolesFilter = HubRole | 'Tous';

// on vient récupérer les valeurs pour les utiliser dans les select de filtrage
// contient maintenant les chaîne correspondants aux valeurs issue du schema
const STATUS_FILTER: StatusFilter[] = ['Tous', ...hubStatusSchema.options];
const ROLE_FILTER: RolesFilter[] = ['Tous', ...hubRoleSchema.options];

// const ROLE_FILTER:
// const STATUS = [
//   { label: 'Tous', value: 'all' },
//   { label: 'En attente', value: 'En attente' },
//   { label: 'Valider', value: 'Valider' },
//   { label: 'Refuser', value: 'Refuser' },
// ];
//
// const ROLES = [
//   { label: 'Tous', value: 'all' },
//   { label: 'Administrateur', value: 'Administrateur' },
//   { label: 'Membre', value: 'Membre' },
// ];

export function HubDetailPage() {
  const { id } = useParams();

  // useState pour le select de filtrage
  const [filterStatusValue, setFilterStatusValue] =
    useState<StatusFilter>('Valider');
  const [filterRoleValue, setFilterRoleValue] = useState<RolesFilter>('Tous');

  // Est ce vraiment correct ?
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

  const acceptedMember = hub.members.filter(
    (member) => member.status === 'Valider',
  );

  const deletedMember = hub.members.filter(
    (member) => member.status === 'Refuser',
  );

  const members = hub.members;

  console.log(deletedMember);

  return (
    <div>
      <BackButton link="/hubs" />

      {/* HEADER */}
      <div className="mb-5 bg-primary-foreground p-5 rounded shadow flex items-center justify-between">
        <div className="flex gap-x-5 items-center">
          <InitialAvatar text={firstLetterUppercase(hub.name)} />

          <div>
            <PageTitle title={hub.name} />
            <div className="flex gap-x-4">
              <HubRoleBadge role={hub.role} />
              {hub.isOwner && <HubOwnerBadge />}
              {hub.isPrincipal && <HubPrincipalBadge />}
            </div>
          </div>
        </div>

        <Button>
          <Pencil />
          <Link to="">Modifier</Link>
        </Button>
      </div>

      {/* TODO:" si un membre est en attente l'afficher " */}
      {/* MEMBER WAITING */}
      {waitingMember.length > 0 && (
        <div className="my-4 bg-orange-100 p-5 rounded shadow border border-orange-200 flex flex-col gap-y-3">
          {waitingMember.map((member) => (
            // <li
            //   className="flex justify-between items-center gap-y-5"
            //   key={member.email}
            // >
            <div className="flex justify-between items-center gap-y-5 border border-orange-300 p-4 rounded-2xl">
              <div className="flex gap-x-5 items-center">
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
                <Button variant="secondary">Refuser</Button>
                <Button>Accepter</Button>
              </div>
            </div>

            // </li>
          ))}
        </div>
      )}

      {/* MAIN body */}
      <div className="mb-5 bg-primary-foreground p-5 rounded shadow">
        <div className="flex mb-5 gap-x-4 rounded">
          {/* MEMBERS */}
          <div className="p-5 border flex-2">
            <div className="flex justify-between items-center">
              <p className="font-bold">{acceptedMember.length} membre(s)</p>

              <div className="flex gap-x-5 items-center ">
                {/* TODO: créer des composants pour chacune des select listes + commentaire pour utilisation */}
                <Select
                  value={filterStatusValue}
                  // on passe value && (if) car le select peut retourner un null
                  onValueChange={(newStatus) =>
                    newStatus && setFilterStatusValue(newStatus)
                  }
                >
                  <SelectTrigger
                    className="w-full max-w-48"
                    aria-label="Status"
                  >
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Status</SelectLabel>
                      {STATUS_FILTER.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>

                <Select
                  value={filterRoleValue}
                  onValueChange={(newRole) =>
                    newRole && setFilterRoleValue(newRole)
                  }
                >
                  <SelectTrigger className="w-full max-w-48">
                    <SelectValue placeholder="Rôles" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Role</SelectLabel>
                      {ROLE_FILTER.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Tableau des membres du foyer */}
            {/* TODO: créer un composant */}
            <div className=" flex flex-col gap-y-4 my-5">
              {/* Par defaut, uniquement les membres valider du groupe */}
              {members.map((member) => (
                <div className="flex justify-between items-center">
                  <div className="flex gap-x-4 items-center">
                    <InitialAvatar text={member.email} />
                    <div className="">
                      <p className="font-bold">{member.email}</p>
                      <p>
                        {/* TODO: ajouter dans la reponse api si user est propriétaire du foyer pour affichage */}
                        {/* {member.isOwner && 'Propriétaire,'} ajoutée le{' '} */}
                        {/* TODO: ajouter un nouvelle date (date d'ajout) du membre dans le foyer */}
                        ajouté le {displayDateFrenchFormat(member.addedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-x-5">
                    <HubRoleBadge role={member.role} />

                    {/* TODO: afficher bouton cliquable  */}
                    {/* non afficher pour soit meme */}
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button variant="outline" className="pl-2!">
                            <Ellipsis />
                          </Button>
                        }
                      />
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuGroup>
                          {/* TODO: uniquement pour propriétaire, disponible que pour admin et permet de définir user comme successeur */}
                          {/* Dispo uniquement sur > 1 membre */}
                          <DropdownMenuItem
                            onClick={() =>
                              alert(
                                'Ouvre une confirmation pour définir user comme successeur',
                              )
                            }
                          >
                            <Baby />
                            Définir comme successeur
                          </DropdownMenuItem>

                          {/* TODO: uniquement pour admin + ouverture d'une modal pour changer le role */}
                          <DropdownMenuItem
                            onClick={() =>
                              alert('Ouvre la modale pour modifier le role')
                            }
                          >
                            <UserRoundPen />
                            Modifier le rôle
                          </DropdownMenuItem>

                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() => alert('Déclenche la suppression')}
                          >
                            <CircleX />
                            Supprimer
                          </DropdownMenuItem>

                          {/* TODO: partir d'une foyer  */}
                          {/* uniquement dispo pour l'user  */}
                          {/* pour le propriétaire, quitter le foyer déclenche la suppression si il est seul ou impossible sans avoir definis un successeur */}
                          <DropdownMenuItem
                            variant="destructive"
                            onClick={() =>
                              alert(
                                'Affiche la comfirmation pour quitter le foyer',
                              )
                            }
                          >
                            <CircleX />
                            Quitter le foyer
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-y-4">
            {/* ADRESSE */}

            <div className="p-5 border flex-1 rounded">
              <h2 className="font-bold mb-2 text-xl">Adresse</h2>
              <p className="font-bold">{hub.street}</p>
              <p className="font-bold">{hub.city}</p>
              <p className="font-bold">{hub.country}</p>
            </div>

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
