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

export function HubDetailPage() {
  const { id } = useParams();

  if (!id) {
    throw new Error('hub id is not found');
  }

  const { data: hub, isPending, isError } = useHubDetail(id);

  if (isError) {
    console.log(isError);
    return <div className="">Error serveur</div>;
  }

  if (isPending) {
    return <div className="">Chargement des données</div>;
  }

  if (!hub) {
    return <div className="">Aucune données</div>;
  }

  console.log(hub);
  return (
    <div>
      {/* HEADER */}
      <div className="mb-10">
        {/* ARIANE */}
        <BackButton link="/hubs" />

        <div className="flex justify-between items-center">
          <div className="flex gap-x-5 items-center">
            <InitialAvatar text={firstLetterUppercase(hub.name)} />

            <div className="">
              <PageTitle title={hub.name} />
              <div className="">
                {/* TODO: modifier pour que ca soit plus sympa */}
                {hub.role} - {hub.isOwner ? 'Propriétaire' : ''}{' '}
                {hub.isPrincipal ? ' - Principale' : '- Secondaire'}
              </div>
            </div>
          </div>

          <Button>
            <Pencil />
            <Link to="">Modifier</Link>
          </Button>
        </div>
      </div>

      {/* TODO:" si un membre est en attente l'afficher " */}
      <div className=""></div>

      {/* MAIN body */}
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
