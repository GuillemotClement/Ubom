import { getFirstLetter } from '@/helpers/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';

type BadgeIconProps = {
  text: string;
};

export default function BadgeIcon({ text }: BadgeIconProps) {
  return (
    <Avatar size="lg">
      <AvatarFallback className="bg-primary text-primary-foreground">
        {getFirstLetter(text)}
      </AvatarFallback>
    </Avatar>
  );
}
