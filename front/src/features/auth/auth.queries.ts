import { useQuery } from '@tanstack/react-query';
import { authService } from './auth.service';

export const meKey = ['me'] as const;

// c'est cette query qu'on vient récupérer pour afficher les données user
export const useMe = () => {
  return useQuery({
    queryKey: meKey,
    queryFn: authService.me,
    staleTime: 5 * 60_000, // ne change qu'a la connexion ou deconnexion, et le cache est alors mis a jour a la main
  });
};
