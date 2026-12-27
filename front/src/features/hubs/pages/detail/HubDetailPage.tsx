import { Link, useParams } from 'react-router';
import { useHubDetail } from '../../hub.queries';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react';
import { firstLetterUppercase } from '@/helpers/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
import { HubAdressRow } from './components/HubAdressRow';
import { HubStatusCell } from './components/StatusCell';
import { HubRoleBadge } from './components/HubRoleBadge';
import { HubOwnerBadge } from './components/HubOwnerBadge';
import { HubPrincipalBadge } from './components/HubPrincipalBadge';
import { displayDateFrenchFormat } from '@/helpers/date';
import { hubStatusSchema, type HubStatus } from '../../hub.schema';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type StatusFilter = HubStatus | 'Tous';

const STATUS_FILTER: StatusFilter[] = ['Tous', ...hubStatusSchema.options];

export function HubDetailPage() {
  const { id } = useParams();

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

  console.log(STATUS_FILTER);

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
        <div className="my-4 bg-orange-100 p-5 rounded shadow border border-orange-200">
          <ul>
            {waitingMember.map((member) => (
              // TODO: controller espace entre plusieurs membres en attente
              <li
                className="flex justify-between items-center gap-y-5"
                key={member.email}
              >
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
                      Demande à rejoindre le foyer depuis le{' '}
                      <span className="font-bold">
                        {displayDateFrenchFormat(member.addedAt)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="">
                  <Button>Refuser</Button>
                  <Button>Accepter</Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* MAIN body */}
      <div className="mb-5 bg-primary-foreground p-5 rounded shadow">
        <div className="flex mb-5">
          {/* MEMBERS */}
          <div className="p-5 border border-blue-500 flex-2">
            <div className="">
              <p>{acceptedMember.length} membre(s)</p>

              <div className="">
                <Select items={STATUS_FILTER}>
                  <SelectTrigger className="w-full max-w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Status</SelectLabel>
                      {STATUS_FILTER.map((status) => (
                        <SelectItem key={status} value={status} />
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* ADRESSE */}
          <div className="p-5 border border-green-500 shadow flex-1">
            <h2>Adresse</h2>
          </div>
        </div>

        <div className="p-5 border border-red-500">Suppression</div>
      </div>

      <div className=" flex gap-x-10 p-3">
        {/* ADRESSE */}
        <div className="border border-gray-500 bg-white w-70 px-3 py-4">
          <h2 className="text-2xl font-bold mb-1">Adresse</h2>
          <HubAdressRow label="Rue" value={hub.street} />
          <HubAdressRow label="Ville" value={hub.city} />
          <HubAdressRow label="Pays" value={hub.country} />
        </div>

        {/* MEMBER */}
        <div className="flex-1 border border-blue-200 bg-white px-3 py-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-2xl">Membres</h2>

            <Dialog>
              <DialogTrigger render={<Button>Inviter un membre</Button>} />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Code d'invitation</DialogTitle>
                  <DialogDescription>
                    Ce code permet à un un utilisateur de rejoindre votre foyer
                  </DialogDescription>
                </DialogHeader>

                <div className="">
                  <p>{hub.invitationKey}</p>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Table className="border">
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Droit</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hub.members.map((member) => (
                <TableRow key={member.email}>
                  <TableCell>{member.email}</TableCell>
                  {/* TODO: ajouter le status */}
                  <HubStatusCell value={member.status} />
                  {/* TODO: ajouter le droit */}
                  <TableCell>{member.role}</TableCell>
                  <TableCell>
                    <Button>Supprimer</Button>
                    <Button>Désigner successeur</Button>
                    <Button>Modifier le rôle</Button>
                    <Button>Accepter</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* FOOTER */}
      <div className="border border-red-500 bg-white">
        <h3>Supprimer le foyer</h3>
        <div className="flex justify-between">
          <p className="flex-1">
            Réserver au propriétaire. Si le foyer compte plusieurs membres, il
            est nécessaire de désigner un succèsseur avant de pouvoir supprimer
            le foyer
          </p>

          <Button variant={'destructive'} className="flex-1">
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
}
