import { WifiOff } from 'lucide-react';
import { SharedMessage } from './SharedMessage';
import { Panel } from './Panel';
import { handleError } from '@/helpers/axiosError';

type ErrorStateProps = {
  refetch: () => void;
  error: Error;
};

export function ErrorState({ refetch, error }: ErrorStateProps) {
  return (
    <Panel
      variant={'default'}
      className="flex justify-center items-center min-h-96"
      role="alert"
    >
      <SharedMessage
        title={"Impossible d'afficher les données"}
        icon={<WifiOff />}
        buttonText={'Réessayer'}
        onClick={refetch}
        description={handleError(error)}
      />
    </Panel>
  );
}
