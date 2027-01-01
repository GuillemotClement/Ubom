import { LoaderCircle } from 'lucide-react';
import { Panel } from './Panel';
import { StateIcon } from './StateIcon';

export function LoadingState() {
  return (
    <Panel className="flex flex-col justify-center items-center min-h-96">
      <StateIcon variant={'no-border'}>
        <LoaderCircle className="animate-spin" />
      </StateIcon>
      <p className="font-bold">Chargement en cours ...</p>
    </Panel>
  );
}
