import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Send } from "lucide-react";

type DialogInvitationKeyProps = {};

export default function DialogInvitationKey({}: DialogInvitationKeyProps) {
  return (
    <Dialog>
      <DialogTrigger>
        <Button size="lg">
          <Send />
          Rejoindre un foyer
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rejoindre un foyer</DialogTitle>
          <DialogDescription>
            Saisir le code du foyer pour demander à rejoindre un foyer
          </DialogDescription>
        </DialogHeader>
        {/* <div className="">
                  <Label htmlFor="invitationKey">Code</Label>
                  <Input id="invitationKey" />
                  <Button type="button" onClick={handleSearchHub}>
                    Chercher
                  </Button>
                </div> */}
        {/* <form onSubmit={handleSubmit(onSubmit)}>
          <FieldLabel htmlFor="invitationKey">
            Code d'invitation du foyer
          </FieldLabel>
          <Input
            id="invitationKey"
            placeholder="mek7iekp"
            type="text"
            {...register("invitationKey")}
          />
        </form> */}
      </DialogContent>
    </Dialog>
  );
}
