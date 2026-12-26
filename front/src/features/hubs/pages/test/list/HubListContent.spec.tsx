import { it, describe, expect } from 'vitest';
import { buildHub, mockHubsApi } from '../hub.utils';
import { screen, within } from '@testing-library/react';

import HubListContent from '../../list/components/HubListContent';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/renderwithProviders';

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

      // omo mock la response du serveur
      mockHubsApi([hubA, hubB]);

      // on creer l'user qui viens faire les action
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
  });
});
