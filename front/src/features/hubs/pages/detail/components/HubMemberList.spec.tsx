import { describe, it } from 'vitest';

describe('HubMemberList', () => {
  describe('Filter list member', () => {
    it.todo(
      'should dispay all roles and only validate status per default',
      async () => {},
    );

    it.todo(
      'only user hub with role Administrateur should select status filter',
      async () => {},
    );

    it.todo('should display role selected when is filtered', async () => {});

    it.todo('should display status selected when is filtered', async () => {});

    it.todo(
      'should display "Aucune membres" when no user match with the filter',
      async () => {},
    );
  });

  describe('dropdown action menu', () => {
    describe('button "Définir comme successeur"', () => {
      it.todo('only isOwner user should display the button', async () => {});

      it.todo('only list membre hub superior to 1 member', async () => {});

      it.todo(
        'when is clicking, it should designate user successor',
        async () => {},
      );

      it.todo('only admin membre can be design successor', async () => {});
    });
  });
});
