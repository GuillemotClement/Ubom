import { getFirstLetter } from "@/helpers/utils";
import { Avatar, AvatarFallback } from "../ui/avatar";

type BadgeProps = {
  text: string;
};

export default function Badge({ text }: BadgeProps) {
  return (
    <Avatar size="lg">
      <AvatarFallback className="bg-primary text-primary-foreground">
        {getFirstLetter(text)}
      </AvatarFallback>
    </Avatar>
  );
}
