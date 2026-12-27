import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { createHubSchema, type CreateHubDto } from '../hub.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { handleError } from '@/helpers/axiosError';
import { FieldGroup } from '@/components/ui/field';
import { useCreateHub } from '../hub.queries';
import { FormTextField } from '@/components/form/FormTextField';
import { FormGlobalError } from '@/components/form/FormGlobalError';
import { FormButtons } from '@/components/form/FormButtons';

const defaultValues: CreateHubDto = {
  city: '',
  country: '',
  name: '',
  street: '',
};

export function HubForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<CreateHubDto>({
    defaultValues,
    resolver: zodResolver(createHubSchema),
  });

  // on viens récuperer le hook qui contient la query
  const createHub = useCreateHub();

  const onSubmit: SubmitHandler<CreateHubDto> = (values) =>
    createHub.mutate(values, {
      onSuccess: () => navigate('/hubs'),
      onError: (error) =>
        setError('root.server', { message: handleError(error) }),
    });

  return (
    <div className="">
      <form onSubmit={handleSubmit(onSubmit)} className="w-200">
        <FieldGroup>
          <FormTextField
            id="name"
            label="Nom du foyer"
            isRequired="true"
            error={errors.name}
            register={register('name')}
            placeholder="Maison du bonheur"
          />

          <FormTextField
            id="street"
            label="Rue"
            isRequired="true"
            error={errors.street}
            register={register('street')}
            placeholder="5, rue du fun"
          />

          <FormTextField
            id="city"
            label="Ville"
            isRequired="true"
            error={errors.city}
            register={register('city')}
            placeholder="Weedland"
          />

          <FormTextField
            id="country"
            label="Pays"
            isRequired="true"
            error={errors.country}
            register={register('country')}
            placeholder="Bretagne"
          />

          {errors.root?.server && (
            <FormGlobalError error={errors.root.server.message} />
          )}

          <FormButtons
            onClickReset={() => reset()}
            isDisabled={createHub.isPending}
          />
        </FieldGroup>
      </form>
    </div>
  );
}
