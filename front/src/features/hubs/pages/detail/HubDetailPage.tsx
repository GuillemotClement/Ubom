import { useParams } from 'react-router';
import { useHubDetail } from '../../hub.queries';
import { BackButton } from './components/BackButton';
import { hubRoleSchema, hubStatusSchema } from '../../hub.schema';
import { HubHeaderDetail } from './components/HubHeaderDetail';
import { HubListUserWaiting } from './components/HubListUserWaiting';
import { HubMemberList } from './components/HubMemberList';
import { HubAdress } from './components/HubAdress';
import { HubInvitationKey } from './components/HubInvitationKey';
import { HubDelete } from './components/HubDelete';
import { ErrorState } from '@/components/shared/ErrorState';
import { LoadingState } from '@/components/shared/LoadingState';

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

  const handleDeleteHub = () => {
    alert('suppression du foyer');
  };

  // TODO: implémenter un ErrorBundary pour catch l'erreur
  if (!id) {
    throw new Error('hub id is not found');
  }

  const { data: hub, isPending, isError, error, refetch } = useHubDetail(id);

  if (isError) {
    return <ErrorState refetch={refetch} error={error} />;
  }

  // TODO: créer un composant HubDisplayPending
  if (isPending) {
    return <LoadingState />;
  }

  // TODO: créer un composant HubDisplayEmpty
  if (!hub) {
    return <div className="">Aucune données</div>;
  }

  const waitingMember = hub.members.filter(
    (member) => member.status === hubStatusSchema.enum['En attente'],
  );

  return (
    <div>
      <BackButton link="/hubs" />
      <HubHeaderDetail hub={hub} />

      {hub.role === hubRoleSchema.enum.Administrateur &&
        waitingMember.length >= 1 && (
          <HubListUserWaiting
            members={waitingMember}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        )}

      <div className="mb-5 bg-primary-foreground p-5 rounded shadow">
        <div className="flex mb-5 gap-x-4 rounded">
          <HubMemberList members={hub.members} />
          <div className="flex-1 flex flex-col gap-y-4">
            {/* ADRESSE */}
            <HubAdress hub={hub} />
            <HubInvitationKey invitationKey={hub.invitationKey} />
          </div>
        </div>
      </div>

      {hub.isOwner && (
        <HubDelete members={hub.members} onDelete={handleDeleteHub} />
      )}
    </div>
  );
}
