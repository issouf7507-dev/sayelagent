import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/contexts/AuthContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDown,
  Wallet,
  TrendingUp,
  DollarSign,
  FileText,
  Download,
} from "lucide-react";

export function DashboardPage() {
  const { user } = useAuth();

  const getTitle = () => {
    if (user?.user_type === "superadmin") return "Dashboard Global";
    if (user?.user_type === "master_admin") return "Dashboard Master";
    return "Dashboard";
  };

  const metrics = [
    {
      title: "Total Transactions",
      value: "2,850,430",
      change: "+15.5%",
      changeType: "increase",
      icon: DollarSign,
      iconColor: "text-blue-500",
    },
    {
      title: "Commissions",
      value: "142,700",
      change: "+8.5%",
      changeType: "increase",
      icon: TrendingUp,
      iconColor: "text-green-500",
    },
    {
      title: "Total Caisse",
      value: "3,564,450",
      change: "-2.5%",
      changeType: "decrease",
      icon: Wallet,
      iconColor: "text-orange-500",
    },
    {
      title: "Transactions en cours",
      value: "15",
      change: "En traitement",
      changeType: "warning",
      icon: FileText,
      iconColor: "text-purple-500",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "income",
      name: "Transfert vers M. Koné",
      service: "Mobile Money",
      date: "30 Oct 2024, 10:15 AM",
      amount: "1,640,000",
    },
    {
      id: 2,
      type: "expense",
      name: "Dépôt Client A",
      service: "Banque",
      date: "29 Oct 2024, 6:45 PM",
      amount: "5,720,000",
    },
    {
      id: 3,
      type: "income",
      name: "Paiement Service X",
      service: "E-Wallet",
      date: "28 Oct 2024, 8:30 AM",
      amount: "388,500",
    },
    {
      id: 4,
      type: "income",
      name: "Commission Service Y",
      service: "Finance",
      date: "27 Oct 2024, 3:50 PM",
      amount: "1,842,000",
    },
  ];

  return (
    <DashboardLayout breadcrumbTitle={getTitle()} showBreadcrumb={false}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-row items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight lg:text-2xl">
            {getTitle()}
          </h1>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="default">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div
                    className={`${metric.iconColor} flex h-10 w-10 items-center justify-center rounded-lg border`}
                  >
                    <metric.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-sm text-muted-foreground">
                    {metric.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-3xl font-bold">{metric.value} FCFA</div>
                  <div
                    className={`flex items-center space-x-1 text-sm ${
                      metric.changeType === "increase"
                        ? "text-green-600"
                        : metric.changeType === "decrease"
                        ? "text-red-600"
                        : "text-orange-600"
                    }`}
                  >
                    {metric.changeType === "increase" && (
                      <TrendingUp className="h-4 w-4" />
                    )}
                    {metric.changeType === "decrease" && (
                      <ArrowDown className="h-4 w-4" />
                    )}
                    <span>{metric.change}</span>
                  </div>
                  {metric.changeType !== "warning" && (
                    <p className="text-xs text-muted-foreground">
                      vs mois précédent
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts and Activity Section */}
        <div className="grid gap-4 xl:grid-cols-3">
          {/* Activity Chart Placeholder */}
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle>Activité Récente</CardTitle>
              <CardDescription>Last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Graphique d'activité
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Résumé</CardTitle>
              <CardDescription>Mois en cours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-3xl font-bold">24,456,000 FCFA</div>
                <div className="flex items-center space-x-1 text-sm text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span>15.5%</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-md p-3 bg-muted">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-blue-500" />
                    <span className="text-sm text-muted-foreground">
                      Mobile Money
                    </span>
                  </div>
                  <span className="text-sm font-medium">48%</span>
                </div>
                <div className="flex items-center justify-between rounded-md p-3 bg-muted">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                    <span className="text-sm text-muted-foreground">
                      Transferts
                    </span>
                  </div>
                  <span className="text-sm font-medium">32%</span>
                </div>
                <div className="flex items-center justify-between rounded-md p-3 bg-muted">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-orange-500" />
                    <span className="text-sm text-muted-foreground">
                      Autres
                    </span>
                  </div>
                  <span className="text-sm font-medium">20%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Transactions Récentes</CardTitle>
                <Button variant="outline" size="sm">
                  Voir tout
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
                  >
                    <div className="space-y-1">
                      <p className="font-medium text-sm">{activity.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {activity.service} • {activity.date}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p
                        className={`font-medium text-sm ${
                          activity.type === "income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {activity.amount} FCFA
                      </p>
                      <Badge variant="outline">
                        {activity.type === "income" ? "Crédit" : "Débit"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>Objectif du Mois</CardTitle>
              <CardDescription>75% Progress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="text-4xl font-bold">
                  10,529,000 FCFA
                  <span className="ml-2 text-base font-normal text-muted-foreground">
                    sur 14,000,000 FCFA
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[75%] bg-gradient-to-r from-blue-500 to-green-500" />
                </div>
              </div>
              <div className="rounded-lg border p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-foreground">
                    Objectif presque atteint !
                  </strong>
                  <br />
                  Encore 3,471,000 FCFA pour atteindre votre objectif mensuel.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
