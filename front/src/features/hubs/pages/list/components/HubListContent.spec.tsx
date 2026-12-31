import { it, describe, expect } from 'vitest';
import { screen, waitFor, within } from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/renderwithProviders';
import { server } from '@/test/server';
import { delay, http, HttpResponse } from 'msw';
import { HubListContent } from './HubListContent';
import { buildHub } from '@/features/hubs/test/hub.factory';
import { HUBS_URL, mockHubsApi } from '@/features/hubs/test/hub.handler';

describe('when HubListContent is rendering', () => {
  describe('when request to set hub principal', () => {
    it('should move the principal badge to the clicked hub', async () => {
      // création des deux hub
      const hubA = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30338',
        isPrincipal: true,
        name: 'hub-a',
      });
      const hubB = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30343',
        name: 'hub-b',
        isPrincipal: false,
      });

      // NOTE: on mock la response du serveur
      mockHubsApi([hubA, hubB]);

      // NOTE: on creer l'user qui viens faire les action
      const user = userEvent.setup();

      // on fais le rendu du composant
      renderWithProviders(<HubListContent />);

      // on fait le click
      await user.click(
        await screen.findByRole('button', { name: 'Définir comme principal' }),
      );

      //  on recupere les card des foyers
      const cardA = screen.getByRole('article', { name: 'hub-a' });
      const cardB = screen.getByRole('article', { name: 'hub-b' });

      // on verifie la presence du badge sur B et l'absence sur A
      expect(await within(cardB).findByText('Principal')).toBeInTheDocument();
      expect(within(cardA).queryByText('Principal')).not.toBeInTheDocument();
    });

    it('should desactivate button when request is submiting', async () => {
      const hubA = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30338',
        isPrincipal: true,
        name: 'hub-a',
      });
      const hubB = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30343',
        name: 'hub-b',
        isPrincipal: false,
      });

      mockHubsApi([hubA, hubB]);
      // le patch ne repond pas -> on test la comportement lorsque la requete est en attente
      server.use(
        http.patch(`${HUBS_URL}/:id/principal`, async () => {
          await delay('infinite');
        }),
      );

      const user = userEvent.setup();
      renderWithProviders(<HubListContent />);

      const button = await screen.findByRole('button', {
        name: 'Définir comme principal',
      });
      await user.click(button);

      await waitFor(() => expect(button).toBeDisabled());
    });

    it('should display error alert when update is failed', async () => {
      const hubA = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30338',
        isPrincipal: true,
        name: 'hub-a',
      });
      const hubB = buildHub({
        id: '11ef95a2-f6c4-4417-b517-d377d4a30343',
        name: 'hub-b',
        isPrincipal: false,
      });

      // retourne la liste
      mockHubsApi([hubA, hubB]);
      // on ajoute une request qui echoue
      server.use(
        http.patch(
          `${HUBS_URL}/:id/principal`,
          () => new HttpResponse(null, { status: 404 }),
        ),
      );

      const user = userEvent.setup();

      // on fais le rendu du composant
      renderWithProviders(<HubListContent />);

      // on fait le click
      await user.click(
        await screen.findByRole('button', { name: 'Définir comme principal' }),
      );

      // test pour le message d'erreur afficher
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Impossible de modifier le foyer',
      );

      // test rien n'as changer
      const cardA = screen.getByRole('article', { name: 'hub-a' });
      expect(within(cardA).getByText('Principal')).toBeInTheDocument();
    });
  });
});
