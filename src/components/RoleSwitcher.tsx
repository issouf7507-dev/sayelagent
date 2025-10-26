import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserType, UserRole } from "@/data/navigationData";

export function RoleSwitcher() {
  const { user, login } = useAuth();

  const switchRole = (
    user_type?: UserType,
    role?: UserRole,
    name?: string,
    email?: string
  ) => {
    login({
      id: user?.id || "1",
      name: name || user?.name || "User",
      email: email || user?.email || "user@example.com",
      user_type,
      role,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="w-full">
          Changer de rôle (Démo)
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Rôles disponibles</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() =>
            switchRole(
              "superadmin",
              undefined,
              "Super Admin",
              "superadmin@example.com"
            )
          }
        >
          Super Admin
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            switchRole(
              "master_admin",
              undefined,
              "Master Admin",
              "master@example.com"
            )
          }
        >
          Master Admin
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            switchRole(
              undefined,
              "admin",
              "Administrateur",
              "admin@example.com"
            )
          }
        >
          Administrateur
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            switchRole(undefined, "user", "Utilisateur", "user@example.com")
          }
        >
          Utilisateur
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
