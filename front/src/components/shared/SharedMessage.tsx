import { Button } from '../ui/button';
import { PageTitle } from './PageTitle';
import { StateIcon } from './StateIcon';
import type { ReactNode } from 'react';

type SharedMessageProps = {
  title: string;
  icon: ReactNode; // INFO: ce type pour tous les element que React doit afficher
  buttonText: string;
  onClick: () => void;
  description: string;
};

// TODO: voir pour changer le nom du composant
export function SharedMessage({
  title,
  icon,
  description,
  onClick,
  buttonText,
}: SharedMessageProps) {
  return (
    <div className="flex justify-center flex-col items-center">
      <StateIcon variant="destructive" className="mb-4">
        {icon}
      </StateIcon>
      <PageTitle title={title} />
      <p className="text-gray-500 mb-4">{description}</p>
      <Button onClick={onClick} size={'lg'}>
        {buttonText}
      </Button>
    </div>
  );
}
