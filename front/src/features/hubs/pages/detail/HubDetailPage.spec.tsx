import { describe, expect, it } from 'vitest';
import { buildHubDetail, buildHubMember } from '../../test/hub.factory';
import { hubRoleSchema, hubStatusSchema } from '../../hub.schema';
import { buildUser } from '@/features/auth/test/auth.factory';
import { mockHubDetailApi } from '../../test/hub.handler';
import { renderWithProviders } from '@/test/renderwithProviders';
import { HubDetailPage } from './HubDetailPage';
import { within, screen } from '@testing-library/react';
import { mockMeApi } from '@/features/auth/test/auth.handler';

describe('when HubDetailPage is rendering', () => {
  describe('HubListUserWaiting', () => {
    it('should display list of waiting user when user is admin and user is waiting', async () => {
      // PREPARE
      const user = buildUser({ email: 'user@mail.com' });

      const hub = buildHubDetail({
        members: [
          buildHubMember({
            status: hubStatusSchema.enum['En attente'],
            email: 'user-is-waiting@mail.com',
          }),
          buildHubMember({
            email: user.email,
          }),
        ],
      });

      mockHubDetailApi(hub);
      mockMeApi(user);

      // INFO: permet de passer hubId via le router
      renderWithProviders(<HubDetailPage />, {
        route: `/hubs/detail/${hub.id}`,
        path: '/hubs/detail/:id',
      });

      // INFO: region correspond à un aria-label
      // INFO: on test que le bloc est bien présent
      const block = await screen.findByRole('region', {
        name: 'Demandes en attente',
      });
      // INFO: on test que le membre en attente est bien afficher
      expect(
        within(block).getByText('user-is-waiting@mail.com'),
      ).toBeInTheDocument();
      // INFO: on test que le membre valider n'est pas afficher
      expect(within(block).queryByText(user.email)).not.toBeInTheDocument();
    });

    it('should not display list when user is not admin', async () => {
      const user = buildUser({ email: 'user@mail.com' });

      const hub = buildHubDetail({
        members: [
          buildHubMember({
            status: hubStatusSchema.enum['En attente'],
            email: 'user-is-waiting@mail.com',
          }),
          buildHubMember({
            email: user.email,
            role: hubRoleSchema.enum.Membre,
          }),
        ],
      });

      mockHubDetailApi(hub);
      mockMeApi(user);

      renderWithProviders(<HubDetailPage />, {
        route: `/hubs/detail/${hub.id}`,
        path: '/hubs/detail/:id',
      });

      // INFO: permet d'attendre que la page soit charger pour les expects
      // INFO: ici on cible le titre principal du composant
      await screen.findByRole('heading', { name: hub.name });

      // INFO: on vérifie l'absence du bloc en ciblant l'aria label
      expect(
        screen.queryByRole('region', { name: 'Demandes en attente' }),
      ).not.toBeInTheDocument();
    });

    it('should not display list when no user is waiting', async () => {
      const user = buildUser({ email: 'user@mail.com' });

      const hub = buildHubDetail({
        members: [
          buildHubMember({
            email: user.email,
            role: hubRoleSchema.enum.Administrateur,
          }),
        ],
      });

      mockHubDetailApi(hub);
      mockMeApi(user);

      renderWithProviders(<HubDetailPage />, {
        route: `/hubs/detail/${hub.id}`,
        path: '/hubs/detail/:id',
      });

      await screen.findByRole('heading', { name: hub.name });

      expect(
        screen.queryByRole('region', { name: 'Demandes en attente' }),
      ).not.toBeInTheDocument();
    });
  });
});
