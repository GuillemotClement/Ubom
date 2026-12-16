import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useHubs } from "../hub.queries";

export default function HubList() {
  const { data: hubs, isPending, isError } = useHubs();

  // const isPending = true;

  // const isError = true;

  console.log(hubs);
  // console.log(isPending);
  // console.log(isError);

  if (isPending) {
    return <div className="">en attente</div>;
  }

  if (isError) {
    console.log(isError);
    return <div className="">erreur</div>;
  }

  return (
    <Table>
      <TableCaption>Ma liste des foyer</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Nom</TableHead>
          <TableHead>Rue</TableHead>
          <TableHead>Ville</TableHead>
          <TableHead>Pays</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {hubs.map((hub) => (
          <TableRow key={hub.id}>
            <TableCell>{hub.name}</TableCell>
            <TableCell>{hub.street}</TableCell>
            <TableCell>{hub.city}</TableCell>
            <TableCell>{hub.country}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
