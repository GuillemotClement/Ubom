import { api } from '@/lib/api';
import {
  hubPreviousSchema,
  hubSchema,
  type CreateHubDto,
  type Hub,
  type HubDetail,
  type HubPrevious,
} from './hub.schema';

export const hubService = {
  async create(dto: CreateHubDto): Promise<Hub> {
    const response = await api.post('/hubs', dto);

    console.log('Response in service: ', response);
    return hubSchema.parse(response.data);
  },

  async list(): Promise<Hub[]> {
    const { data } = await api.get('/hubs');
    return data;
  },

  async details(hubId: string): Promise<HubDetail> {
    const { data } = await api.get(`/hubs/${hubId}`);
    return data;
  },

  async findWithInvitationKey(key: string): Promise<HubPrevious> {
    const { data } = await api.get(`/hubs/invitation/${key}`);
    return hubPreviousSchema.parse(data);
  },

  async requestToJoinHub(hubId: string): Promise<void> {
    const { data } = await api.post(`/hubs/invitation/${hubId}`);
    return data;
  },

  async setIsPrincipalHub(hubId: string): Promise<void> {
    const { data } = await api.patch(`/hubs/${hubId}/principal`);
    return data;
  },
};
