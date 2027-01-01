import { isAxiosError } from 'axios';

export const httpStatus = (error: unknown): number | undefined => {
  return isAxiosError(error) ? error.response?.status : undefined;
};

export const handleError = (error: Error): string => {
  if (!isAxiosError(error)) {
    return 'Une erreur est survenue. Réessayez plus tard';
  }

  const status = httpStatus(error);

  if (status === undefined) {
    return 'Le serveur ne répond pas. Veuillez réessayer plus tard';
  }

  if (status >= 500) {
    return 'Le serveur a rencontré un problème. Réessayez plus tard';
  }

  if (status === 400) {
    return 'Données invalides';
  }

  return 'Une erreur est survenue. Réessayez plus tard';
};
