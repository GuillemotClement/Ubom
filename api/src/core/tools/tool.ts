

export const normalizeEmail = (email: string) => {
  return email.trim().normalize('NFC').toLocaleLowerCase();
};
