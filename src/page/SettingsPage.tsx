import { DashboardLayout } from "@/components/DashboardLayout";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { useAuth } from "@/contexts/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <DashboardLayout breadcrumbTitle="Paramètres">
      <div className="grid gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Paramètres du compte</CardTitle>
            <CardDescription>
              Gérez les paramètres de votre compte et vos préférences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Informations du compte</p>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Nom : <strong>{user?.name}</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  Email : <strong>{user?.email}</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  Type :{" "}
                  <strong>{user?.user_type || user?.role || "N/A"}</strong>
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Changer de rôle (Mode Démo)</p>
              <p className="text-xs text-muted-foreground">
                Cet outil permet de tester les différentes permissions selon les
                rôles. En production, le rôle est déterminé lors de la
                connexion.
              </p>
              <RoleSwitcher />
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
