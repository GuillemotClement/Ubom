import { Button } from '../ui/button';
import { Field } from '../ui/field';

type FormButttonsProps = {
  onClickReset: () => void;
  isDisabled: boolean;
};

export function FormButtons({ onClickReset, isDisabled }: FormButttonsProps) {
  return (
    <Field orientation="horizontal" className="flex justify-end">
      <Button
        type="button"
        variant="outline"
        onClick={onClickReset}
        disabled={isDisabled}
      >
        Réinitialisation
      </Button>
      <Button type="submit" disabled={isDisabled}>
        {isDisabled ? 'Envoi...' : 'Valider'}
      </Button>
    </Field>
  );
}
