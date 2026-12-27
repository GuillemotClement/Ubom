import { getFirstLetter } from '@/helpers/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';

type InitialAvatarProps = {
  text: string;
};

export function InitialAvatar({ text }: InitialAvatarProps) {
  return (
    <Avatar size="lg">
      <AvatarFallback className="bg-primary text-primary-foreground">
        {getFirstLetter(text)}
      </AvatarFallback>
    </Avatar>
  );
}
