import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link, NavLink, useNavigate } from "react-router";
import { meKey, useMe } from "@/features/auth/auth.queries";
import { getFirstLetter } from "@/helpers/utils";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/auth.service";
import { queryClient } from "@/lib/query-client";

export default function Header() {
  const { data: user } = useMe();
  const navigate = useNavigate();
  const logout = useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      queryClient.setQueryData(meKey, null);
      navigate("/");
    },
  });

  return (
    <header className="flex justify-between shadow px-10 py-5 items-center">
      <div className="">Ubom</div>

      <nav>
        <ul className="flex gap-x-4">
          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>
          {user && (
            <li>
              <NavLink to="/hubs">Foyer</NavLink>
            </li>
          )}
        </ul>
      </nav>

      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button>{getFirstLetter(user?.email).toUpperCase()}</Button>
            }
          />
          <DropdownMenuContent>
            {/* <DropdownMenuGroup>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuGroup> */}
            {/* <DropdownMenuSeparator />
          <DropdownMenuItem>GitHub</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuItem disabled>API</DropdownMenuItem>
          <DropdownMenuSeparator /> */}
            <DropdownMenuItem>
              <Button
                variant={"destructive"}
                onClick={() => logout.mutate()}
                disabled={logout.isPending}
              >
                Déconnexion
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <div className="">
          <Button>
            <Link to="/auth/register">Inscription</Link>
          </Button>

          <Button>
            <Link to="/auth/login">Connexion</Link>
          </Button>
        </div>
      )}
    </header>
  );
}
