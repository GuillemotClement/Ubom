import { Button } from "../ui/button";
import { Field } from "../ui/field";

type FormButttons = {
  onClickReset: () => void;
  isDisabled: boolean;
};

export default function FormButtons({
  onClickReset,
  isDisabled,
}: FormButttons) {
  return (
    <Field orientation="horizontal">
      <Button type="reset" variant="outline" disabled={isDisabled}>
        Reset
      </Button>
      <Button type="submit" onClick={onClickReset}>
        Submit
      </Button>
    </Field>
  );
}
