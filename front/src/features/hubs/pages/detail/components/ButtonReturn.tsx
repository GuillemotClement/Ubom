import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

type ButtonReturnProps = {
  link: string;
  text?: string;
};

export default function ButtonReturn({
  text = 'Retour',
  link,
}: ButtonReturnProps) {
  return (
    <div className="my-5">
      <Button variant={'destructive'}>
        <ArrowLeft />
        <Link to={link}>{text}</Link>
      </Button>
    </div>
  );
}
