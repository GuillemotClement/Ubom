import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link, NavLink } from "react-router";

export default function Header() {
  return (
    <header className="flex justify-between shadow px-10 py-5 items-center">
      <div className="">Ubom</div>

      <nav>
        <ul className="flex gap-x-4">
          <li>
            <NavLink to="/">Accueil</NavLink>
          </li>
          <li>
            <NavLink to="/hubs">Foyer</NavLink>
          </li>
        </ul>
      </nav>

      {/* TODO: add if for display one when user is logout */}
      <div className="">
        <Button>
          <Link to="/auth/register">Inscription</Link>
        </Button>

        <Button>
          <Link to="/auth/login">Connexion</Link>
        </Button>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger render={<Button>Profil</Button>} />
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
            <Button variant={"destructive"}>Déconnexion</Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
