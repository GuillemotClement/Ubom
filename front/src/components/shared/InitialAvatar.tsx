import { getFirstLetter } from '@/helpers/utils';
import { Avatar, AvatarFallback } from '../ui/avatar';

type InitialAvatarProps = {
  text: string;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
};

export function InitialAvatar({
  text,
  bgColor,
  borderColor,
  textColor,
}: InitialAvatarProps) {
  let colors = 'bg-primary text-primary-foreground';

  // TODO: améliorer le systeme de couleur
  if (bgColor && borderColor && textColor) {
    colors = `${bgColor} ${borderColor} ${textColor}`;
  }

  // TODO: permettre de passer plusieurs tailles

  return (
    <Avatar className="rounded-lg after:rounded-lg size-12">
      <AvatarFallback className={`${colors} rounded-lg text-xl`}>
        {getFirstLetter(text)}
      </AvatarFallback>
    </Avatar>
  );
}
