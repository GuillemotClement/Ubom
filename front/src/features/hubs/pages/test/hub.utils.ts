import type { Hub } from "../../hub.schema";

// fonction qui permet de fabriquer un objet valide
// Partial<Hub> rend tous les champs facultatif, on passe seulement ce que l'on souhaite changer
// ={} -> permet d'appeler la fonction sans passer d'argument
// ...overrides -> permet de copier par dessus les valeurs par defaut
// une valeur doit être définis pour toutes les valeurs obligatoire du test
export const buildHub = (overrides: Partial<Hub> = {}): Hub => ({
  id: "11ef95a2-f6c4-4417-b517-d377d4a30338",
  name: "Kerven Lapaul",
  street: "5, kerven lapaul",
  city: "Melrand",
  country: "Bretagne",
  createdAt: new Date("2026-12-17T19:53:13.598Z"),
  updatedAt: new Date("2026-12-17T19:53:13.598Z"),
  isPrincipal: false,
  role: "Administrateur",
  status: "Valider",
  isOwner: true,
  ...overrides,
});
