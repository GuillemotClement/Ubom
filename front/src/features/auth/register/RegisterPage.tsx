import { useForm, type SubmitHandler } from "react-hook-form";
import { FieldGroup } from "@/components/ui/field";
import FormTitle from "@/components/form/FormTitle";
import FormButtons from "@/components/form/FormButtons";
import { FormInputFieldText } from "@/components/form/FormInputFieldText";
import { useMutation } from "@tanstack/react-query";
import { authService } from "../auth.service";
import { useNavigate } from "react-router";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../auth.schema";

type RegisterValue = {
  email: string;
  password: string;
};

const defaultValues = {
  email: "",
  password: "",
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState<boolean>(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      console.log("data fron page", data);
      // TODO: add to store the user data,
      // navigate("/");
    },
    onError: (err: Error) => {
      setGlobalError(err.message);
    },
    onMutate: (ctx) => {
      setIsSending(true);
    },
  });

  const onSubmit: SubmitHandler<RegisterValue> = (value: RegisterDto) => {
    console.log("value send to bakcend:", value);
    registerMutation.mutate(value);
  };

  const {
    register,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm<RegisterValue>({
    defaultValues,
    resolver: zodResolver(registerSchema),
  });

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
            register={register("email", { required: "Un email est requis" })}
          />

          <FormInputFieldText
            id="password"
            label="Mot de passe"
            isRequired="true"
            type="password"
            error={errors.password}
            placeholder="Un mot de passe de 8 caractères minimum"
            register={register("password", {
              required: "Un mot de passe est requis",
            })}
          />

          <div className="">
            {globalError && (
              <p className="font-3xl text-red-500 text-center font-bold">
                {globalError}
              </p>
            )}
          </div>

          <FormButtons onClickReset={reset} disabled={isSending} />
        </FieldGroup>
      </form>
    </div>
  );
}
