import {
  hubRoleSchema,
  hubStatusSchema,
  type Hub,
  type HubDetail,
  type HubMember,
} from '../hub.schema';

// fonction qui permet de fabriquer un objet valide
// Partial<Hub> rend tous les champs facultatif, on passe seulement ce que l'on souhaite changer
// ={} -> permet d'appeler la fonction sans passer d'argument
// ...overrides -> permet de copier par dessus les valeurs par defaut
// une valeur doit être définis pour toutes les valeurs obligatoire du test
export const buildHub = (overrides: Partial<Hub> = {}): Hub => ({
  id: crypto.randomUUID(),
  name: 'Kerven Lapaul',
  street: '5, kerven lapaul',
  city: 'Melrand',
  country: 'Bretagne',
  createdAt: new Date('2026-12-17T19:53:13.598Z'),
  updatedAt: new Date('2026-12-17T19:53:13.598Z'),
  isPrincipal: false,
  role: 'Administrateur',
  status: 'Valider',
  isOwner: true,
  ...overrides,
});

export const buildHubMember = (
  overrides: Partial<HubMember> = {},
): HubMember => ({
  email: 'user@mail.com',
  addedAt: new Date('2026-12-17T19:53:13.598Z'),
  updatedAt: new Date('2026-12-17T19:53:13.598Z'),
  status: hubStatusSchema.enum.Valider,
  role: hubRoleSchema.enum.Administrateur,
  ...overrides,
});

export const buildHubDetail = (
  overrides: Partial<HubDetail> = {},
): HubDetail => ({
  invitationKey: 'random-invit',
  ...buildHub(), // permet de créer un hub et de compléter les champs
  members: [buildHubMember()], // permet de créer un user par defaut dans la liste des membres
  ...overrides,
});
