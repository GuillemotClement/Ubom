import { useNavigate } from "react-router";
import { loginSchema, type LoginDto } from "../auth.schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { authService } from "../auth.service";
import { meKey } from "../auth.queries";
import { httpStatus } from "@/helpers/axiosError";
import FormTitle from "@/components/form/FormTitle";
import { FormInputFieldText } from "@/components/form/FormInputFieldText";
import { FieldGroup } from "@/components/ui/field";
import FormButtons from "@/components/form/FormButtons";

const defaultValues: LoginDto = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<LoginDto>({
    defaultValues,
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (user) => {
      queryClient.setQueryData(meKey, user);
      navigate("/");
    },
    onError: (error) => {
      const status = httpStatus(error);
      // if(status === 409){
      //   setError('email', { message: ''})
      // }
      setError("root.server", {
        message:
          status === 400
            ? "Les informations envoyées sont invalides"
            : "Le serveur ne répond pas, réessayer plus tard",
      });
    },
  });

  const onSubmit: SubmitHandler<LoginDto> = (values) => mutation.mutate(values);

  return (
    <div className="flex justify-center flex-col items-center py-10">
      <form onSubmit={handleSubmit(onSubmit)} className="w-200">
        <FormTitle title="Connexion" />

        <FieldGroup>
          <FormInputFieldText
            id="email"
            label="Email"
            isRequired="true"
            type="email"
            error={errors.email}
            register={register("email")}
          />

          <FormInputFieldText
            id="password"
            label="Mot de passe"
            isRequired="true"
            type="password"
            error={errors.password}
            register={register("password")}
          />

          {errors.root?.server && (
            <p role="alert" className="text-red-500 text-center font-bold">
              {errors.root.server.message}
            </p>
          )}

          <FormButtons
            onClickReset={() => reset()}
            isDisabled={mutation.isPending}
          />
        </FieldGroup>
      </form>
    </div>
  );
}
