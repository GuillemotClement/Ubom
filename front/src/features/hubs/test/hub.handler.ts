import { server } from '@/test/server';
import { http, HttpResponse } from 'msw';
import type { Hub, HubDetail } from '../hub.schema';

export const HUBS_URL = 'http://localhost:3000/api/hubs';

// mock api
export const mockHubsApi = (initialHubs: Hub[]) => {
  let hubs = initialHubs;

  server.use(
    http.get(HUBS_URL, () => HttpResponse.json(hubs)),

    http.patch(`${HUBS_URL}/:id/principal`, ({ params }) => {
      hubs = hubs.map((hub) => ({
        ...hub,
        isPrincipal: hub.id === params.id,
      }));
      return new HttpResponse(null, { status: 204 });
    }),
  );
};

export const mockHubDetailApi = (hubDetail: HubDetail) => {
  server.use(
    http.get(`${HUBS_URL}/${hubDetail.id}`, () => HttpResponse.json(hubDetail)),
  );
};

export const mockHubDetailFailedApi = (hubDetail: HubDetail) => {
  server.use(
    http.get(
      `${HUBS_URL}/${hubDetail.id}`,
      () => new HttpResponse(null, { status: 500 }),
    ),
  );
};
