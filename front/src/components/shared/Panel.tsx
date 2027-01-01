import { cn } from 'cn';
import { cva, type VariantProps } from 'class-variance-authority';
import { useRender } from '@base-ui/react/use-render';

// INFO: cva contient les classes de base du composant
// on déclare ensuite les différents variant du composant avec leur classe
const panelVariants = cva('rounded-xl border p-5 md:p-8', {
  variants: {
    variant: {
      default: 'bg-card',
      warning: 'border-orange-300 bg-orange-50',
      destructive: 'border-red-300 bg-red-50',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

// INFO: PanelProps = toutes les props d'une <div>, plus la prop `variant`.
// - ComponentProps<'div'> : children, className, id, onClick, aria-label...
// - typeof panelVariants : panelVariants est une valeur (une fonction), typeof
//   récupère son type pour pouvoir l'utiliser ici
// - VariantProps<...> : déduit la prop `variant` et ses valeurs possibles depuis
//   la configuration cva. Une variante ajoutée dans cva est donc ajoutée au type,
//   et une variante inconnue est une erreur de compilation
// - & (intersection) : l'objet doit respecter les deux types à la fois
type PanelProps = useRender.ComponentProps<'div'> &
  VariantProps<typeof panelVariants>;

export function Panel({
  className,
  variant = 'default',
  ...props
}: PanelProps) {
  return (
    <div className={cn(panelVariants({ variant }), className)} {...props} />
  );
}
