import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  useFindHubWithInvitationKey,
  useRequestToJoinHub,
} from '@/features/hubs/hub.queries';
import { zodResolver } from '@hookform/resolvers/zod';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import z from 'zod';

const defaultValues = {
  invitationKey: '',
};

const findHubSchema = z.object({
  invitationKey: z.string(),
});

type FindHuhDto = z.infer<typeof findHubSchema>;

export default function DialogInvitationKey() {
  // utiliser le state pour passer conserver la saisie
  const [searchKey, setSearchKey] = useState('');

  const {
    register,
    handleSubmit,
    // reset,
    // setError,
    formState: { errors },
  } = useForm<FindHuhDto>({
    defaultValues,
    resolver: zodResolver(findHubSchema),
  });

  const {
    data: hub,
    // isFetching,
    // isError,
    error,
  } = useFindHubWithInvitationKey(searchKey);

  console.log(errors);

  const onSubmit: SubmitHandler<FindHuhDto> = (values) => {
    console.log(values);
    // avec enabled, c'est lorsque la valeur est soumis que la requête est envoyer
    setSearchKey(values.invitationKey);
  };

  const sendRequestToJoinHub = useRequestToJoinHub();

  const handleRequestToJoin = (hubId: string) => {
    console.log(hubId);
    sendRequestToJoinHub.mutate(hubId, {
      onSuccess: () => console.log('Request envouyer (component'),
      onError: (error) => console.error(error),
    });
  };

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

        <div className="">
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldLabel htmlFor="invitationKey">Clé d'invitation</FieldLabel>
            <Input
              id="invitationKey"
              placeholder="mnwopijqwqwe"
              type="text"
              {...register('invitationKey')}
            />

            <div className="flex justify-end my-4">
              <Button type="submit">Rechercher</Button>
            </div>
          </form>

          {error && <p className="text-red-500">{error.message}</p>}
        </div>

        {hub && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>Propriétaire</TableHead>
                <TableHead>Membre(s)</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>{hub.name}</TableCell>
                <TableCell>{hub.owner}</TableCell>
                <TableCell>{hub.members}</TableCell>
                <TableCell>
                  <Button onClick={() => handleRequestToJoin(hub.id)}>
                    Rejoindre
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        )}
      </DialogContent>
    </Dialog>
  );
}

// tFbc1Lm6NR
