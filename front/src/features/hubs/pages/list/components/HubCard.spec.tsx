import { beforeEach, describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/renderwithProviders';
import { HubCard } from './HubCard';
import { buildHub } from '@/features/hubs/test/hub.factory';

describe('when HubCard is rendering', () => {
  describe('when hub is princpal', () => {
    const hub = buildHub({ isPrincipal: true });

    beforeEach(() => {
      renderWithProviders(<HubCard hub={hub} />);
    });

    it('should not display button for setPrincipal', () => {
      expect(
        screen.queryByRole('button', { name: 'Définir comme principal' }),
      ).not.toBeInTheDocument();
    });

    it('should display label', () => {
      expect(screen.getByText('Principal')).toBeInTheDocument();
    });
  });

  describe('when hub is not principal', () => {
    const hub = buildHub({ isPrincipal: false });

    beforeEach(() => {
      renderWithProviders(<HubCard hub={hub} />);
    });

    it('should display button for set hub Principal', () => {
      expect(
        screen.queryByRole('button', { name: 'Définir comme principal' }),
      ).toBeInTheDocument();
    });

    it('should not display label Principal', () => {
      expect(screen.queryByText('Principal')).not.toBeInTheDocument();
    });
  });
});
