import { useForm, type SubmitHandler } from "react-hook-form";
import { FieldGroup } from "@/components/ui/field";
import FormTitle from "@/components/form/FormTitle";
import FormButtons from "@/components/form/FormButtons";
import { FormInputFieldText } from "@/components/form/FormInputFieldText";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../auth.service";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterDto } from "../auth.schema";
import { httpStatus } from "@/helpers/axiosError";
import { meKey } from "../auth.queries";

const defaultValues: RegisterDto = { email: "", password: "" };

export default function RegisterPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<RegisterDto>({
    defaultValues,
    resolver: zodResolver(registerSchema),
  });

  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (user) => {
      // api a posé le cookie et retourne l'user: le header se met a jour sans rapeller /me
      // permet d'écrire directement dans le cache de reactQuery
      // la cle de la query que l'on veut set et les valeurs
      queryClient.setQueryData(meKey, user);
      navigate("/");
    },
    onError: (error) => {
      const status = httpStatus(error);
      if (status === 409) {
        setError("email", { message: "Un compte existe déjà avec cet email" });
        return;
      }
      setError("root.server", {
        message:
          status === 400
            ? "Les informations envoyées sont invalides"
            : "Le serveur ne répond pas, réeassayer plus tard",
      });
    },
  });

  const onSubmit: SubmitHandler<RegisterDto> = (values) =>
    mutation.mutate(values);

  return (
    <div className="flex justify-center flex-col items-center py-10">
      <form onSubmit={handleSubmit(onSubmit)} className="w-200">
        <FormTitle title="Inscription" />

        <FieldGroup className="">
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
            placeholder="Un mot de passe de 8 caractères minimum"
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
