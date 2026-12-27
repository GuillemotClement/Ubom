import { PageHeader } from '@/components/page/PageHeader';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Link } from 'react-router';
import { HubJoinDialog } from './components/HubJoinDialog';
import { HubListContent } from './components/HubListContent';

export function HubListPage() {
  return (
    <div className="bg-white border shadow p-5">
      <PageHeader
        title="Mes foyers"
        description="Les foyers dont tu es membres, et les invitations en attente."
      >
        <div className="flex gap-x-3">
          <HubJoinDialog />

          <Button size="lg">
            <Plus />
            <Link to="/hubs/new">Créer un foyer</Link>
          </Button>
        </div>
      </PageHeader>

      <HubListContent />
    </div>
  );
}
