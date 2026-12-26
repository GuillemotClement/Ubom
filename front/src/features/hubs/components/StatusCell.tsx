import { Badge } from '@/components/ui/badge';
import { TableCell } from '@/components/ui/table';

type StatusCellProps = {
  value: string;
};

export default function StatusCell({ value }: StatusCellProps) {
  // let variant = '';

  // switch (value) {
  //   case 'Refuser':
  //     variant = 'destructive';
  //     break;
  //   case 'En attente':
  //     variant = 'secondary';
  //     break;
  //   default:
  //     variant = 'default';
  // }

  // TODO: fix le type
  return (
    <TableCell>
      <Badge>{value}</Badge>
    </TableCell>
  );
}
