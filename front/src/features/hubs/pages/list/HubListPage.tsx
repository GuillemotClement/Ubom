import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Link } from 'react-router';
import HubListContent from './components/HubListContent';
import DialogInvitationKey from './components/DialogInvitationKey';
import HeaderPage from '../../../../components/page/HeaderPage';

export default function HubListPage() {
  return (
    <div className="bg-white border shadow p-5">
      <HeaderPage
        title="Mes foyers"
        description="Les foyers dont tu es membres, et les invitations en attente."
      >
        <div className="flex gap-x-3">
          <DialogInvitationKey />

          <Button size="lg">
            <Plus />
            <Link to="/hubs/new">Créer un foyer</Link>
          </Button>
        </div>
      </HeaderPage>

      <HubListContent />
    </div>
  );
}
