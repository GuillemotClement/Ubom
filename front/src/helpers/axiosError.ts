import { isAxiosError } from "axios";

export const httpStatus = (error: unknown): number | undefined => {
  return isAxiosError(error) ? error.response?.status : undefined;
};
