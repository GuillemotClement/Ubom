import { api } from "@/lib/api";
import {
  userSchema,
  type LoginDto,
  type RegisterDto,
  type User,
} from "./auth.schema";
import { httpStatus } from "@/helpers/axiosError";

export const authService = {
  // POST /auth/sign-up: l'api pose le coikie de session et renvoie l'user
  async register(dto: RegisterDto): Promise<User> {
    const { data } = await api.post("/auth/sign-up", dto);
    return userSchema.parse(data);
  },

  async me(): Promise<User | null> {
    try {
      const { data } = await api.get("/me");
      return userSchema.parse(data);
    } catch (error) {
      if (httpStatus(error) === 401) return null;
      throw error;
    }
  },

  async logout(): Promise<void> {
    await api.post("/auth/sign-out");
  },

  async login(dto: LoginDto): Promise<User> {
    const { data } = await api.post("/auth/sign-in", dto);
    return userSchema.parse(data);
  },
};
