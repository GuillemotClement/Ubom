import {
  hubRoleSchema,
  hubStatusSchema,
  type HubMember,
  type HubRole,
  type HubStatus,
} from '@/features/hubs/hub.schema';
import { useState } from 'react';
import { FilterSelect } from './FilterSelect';
import { InitialAvatar } from '@/components/shared/InitialAvatar';
import { displayDateFrenchFormat } from '@/helpers/date';
import { HubRoleBadge } from '../../list/components/HubRoleBadge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Baby, CircleX, Ellipsis, UserRoundPen } from 'lucide-react';

type HubMemberListProps = {
  members: HubMember[];
};

// INFO: permet de récupérer les valeurs de role et de status en ajoutant la valeur Tous
type StatusFilter = HubStatus | 'Tous';
type RolesFilter = HubRole | 'Tous';

// INFO: on vient récupérer les valeurs pour les utiliser dans les select de filtrage
// INFO: contient maintenant les chaîne correspondants aux valeurs issue du schema
const STATUS_FILTER: StatusFilter[] = ['Tous', ...hubStatusSchema.options];
const ROLE_FILTER: RolesFilter[] = ['Tous', ...hubRoleSchema.options];

export function HubMemberList({ members }: HubMemberListProps) {
  // TODO: implémenter le filtrage
  const [filterStatusValue, setFilterStatusValue] = useState<StatusFilter>(
    hubStatusSchema.enum.Valider,
  );
  const [filterRoleValue, setFilterRoleValue] = useState<RolesFilter>('Tous');

  const validateMember = members.filter(
    (member) => member.status === hubStatusSchema.enum.Valider,
  );

  return (
    <div className="p-5 border flex-2 rounded">
      <div className="flex justify-between items-center">
        <p className="font-bold">{validateMember.length} membre(s)</p>

        <div className="flex gap-x-5 items-center ">
          <FilterSelect
            label="Statut"
            selectedValue={filterStatusValue}
            onValueChange={setFilterStatusValue}
            options={STATUS_FILTER}
          />

          <FilterSelect
            label="Rôle"
            selectedValue={filterRoleValue}
            onValueChange={setFilterRoleValue}
            options={ROLE_FILTER}
          />
        </div>
      </div>

      {/* Tableau des membres du foyer */}
      {/* TODO: créer un composant */}
      <div className=" flex flex-col gap-y-4 my-5">
        {/* Par defaut, uniquement les membres valider du groupe */}
        {/*TODO: creer un composant pour display les membre */}
        {validateMember.map((member) => (
          <div className="flex justify-between items-center" key={member.email}>
            <div className="flex gap-x-4 items-center">
              <InitialAvatar text={member.email} />
              <div className="">
                <p className="font-bold">{member.email}</p>
                <p>
                  {/* TODO: ajouter dans la reponse api si user est propriétaire du foyer pour affichage */}
                  {/* {member.isOwner && 'Propriétaire,'} ajoutée le{' '} */}
                  {/* TODO: ajouter un nouvelle date (date d'ajout) du membre dans le foyer et pas cette qui correspond a la demande d'ajout au foyer */}
                  ajouté le {displayDateFrenchFormat(member.addedAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-x-5">
              <HubRoleBadge role={member.role} />

              {/* TODO : créer un composant réutilisable pour les menu */}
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
                    {/* INFO: uniquement pour propriétaire, disponible que pour admin et permet de définir user comme successeur */}
                    {/* TODO: implémenter la feature */}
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

                    {/* INFO: uniquement pour admin + ouverture d'une modal pour changer le role */}
                    {/* TODO: implémenter la feature */}
                    <DropdownMenuItem
                      onClick={() =>
                        alert('Ouvre la modale pour modifier le role')
                      }
                    >
                      <UserRoundPen />
                      Modifier le rôle
                    </DropdownMenuItem>

                    {/*INFO: permet de supprimer le membre du foyer*/}
                    {/* disponible sur les autres utilisateurs */}
                    {/* uniauement disponible pour un admin*/}
                    {/*TODO: implémenter la feature */}
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => alert('Déclenche la suppression')}
                    >
                      <CircleX />
                      Supprimer le membre
                    </DropdownMenuItem>

                    {/* INFO: permet de partir d'un foyer  */}
                    {/* uniquement dispo pour l'user  */}
                    {/* TODO: réfléchir a cette feature => pour le propriétaire, quitter le foyer déclenche la suppression si il est seul ou impossible sans avoir definis un successeur */}
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() =>
                        alert('Affiche la comfirmation pour quitter le foyer')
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
  );
}
