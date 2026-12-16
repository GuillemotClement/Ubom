import { api } from "@/lib/api";
import { hubSchema, type CreateHubDto, type Hub } from "./hub.schema";

export const hubService = {
  async create(dto: CreateHubDto): Promise<Hub> {
    const response = await api.post("/hubs", dto);

    console.log("Response in service: ", response);
    return hubSchema.parse(response.data);
  },

  async list(): Promise<Hub[]> {
    const { data } = await api.get("/hubs");
    return data;
  },
};
