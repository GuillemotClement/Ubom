import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// INFO: T est un type générique : il représente les valeurs possibles du filtre.
// On ne l'écrit pas à l'appel, TypeScript le déduit des props :
//   selectedValue={filterRoleValue} -> T = RolesFilter
// Les trois props partagent le même T : passer le setter des statuts au filtre
// des rôles est donc une erreur de compilation.
//
// `extends string` limite T à du texte, car chaque option sert de key et de
// contenu affiché.
//
// Si T devient `string` sans raison apparente, vérifier d'abord le nom des
// autres props de l'appel : une faute de frappe empêche la déduction.
type FilterSelectProps<T extends string> = {
  label: string;
  selectedValue: T;
  options: T[];
  onValueChange: (value: T) => void;
};

// INFO: <T extends string> déclare T pour la fonction, puis FilterSelectProps<T>
// le transmet aux props
export function FilterSelect<T extends string>({
  selectedValue,
  onValueChange,
  label,
  options,
}: FilterSelectProps<T>) {
  return (
    <Select
      value={selectedValue}
      // INFO: le Select peut envoyer null, on l'ignore : le parent reçoit toujours un T
      onValueChange={(newValue) => newValue && onValueChange(newValue)}
    >
      <SelectTrigger className="w-full max-w-48" aria-label="Status">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{label}</SelectLabel>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
