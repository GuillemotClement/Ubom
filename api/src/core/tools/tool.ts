/** L'email tel qu'il est stocké : sans espaces, en Unicode NFC, en minuscules. */
export const normalizeEmail = (email: string) =>
  email.trim().normalize('NFC').toLowerCase();
