import { Button } from '../ui/button';
import { Field } from '../ui/field';

type FormButttons = {
  onClickReset: () => void;
  isDisabled: boolean;
};

export default function FormButtons({
  onClickReset,
  isDisabled,
}: FormButttons) {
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
