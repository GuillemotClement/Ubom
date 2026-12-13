import { api } from "@/lib/api";
import { registerSchema, type RegisterDto, type User } from "./auth.schema";

export const authService = {
  async register(dto: RegisterDto) {
    const { data } = await api.post("/auth/sign-up", dto);
    console.log("data from service", data);
    return data;
  },
};
