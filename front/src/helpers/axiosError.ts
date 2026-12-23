import { isAxiosError } from "axios";

export const httpStatus = (error: unknown): number | undefined => {
  return isAxiosError(error) ? error.response?.status : undefined;
};

export const handleError = (error: Error): string => {
  const status = httpStatus(error);

  console.log(error);
  console.log(status);

  switch (status) {
    case 400:
      return "Données invalides";
    default:
      return "Serveur indisponible";
  }
};
