// TODO: a tester
export const displayDateFrenchFormat = (value: Date): string => {
  const dateFormater = new Intl.DateTimeFormat('fr-FR');
  return dateFormater.format(new Date(value));
};
