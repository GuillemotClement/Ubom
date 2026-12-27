import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

type BackButtonProps = {
  link: string;
  text?: string;
};

export function BackButton({ text = 'Retour', link }: BackButtonProps) {
  return (
    <div className="my-5">
      <Button variant={'destructive'}>
        <ArrowLeft />
        <Link to={link}>{text}</Link>
      </Button>
    </div>
  );
}
