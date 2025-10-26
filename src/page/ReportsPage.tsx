import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Download,
  Calendar,
  Filter,
  PieChart,
  BarChart,
  Activity,
} from "lucide-react";

export function ReportsPage() {
  const [dateRange, setDateRange] = useState("today");
  const [reportType, setReportType] = useState("overview");
  const [masterFilter, setMasterFilter] = useState("all");

  // Données mockées pour les statistiques
  const stats = {
    totalTransactions: 125000,
    totalRevenue: 12500000,
    totalUsers: 5200,
    avgTransactionAmount: 10000,
    growthRate: 12.5,
  };

  const transactionData = [
    { date: "01", amount: 1500000, count: 120 },
    { date: "02", amount: 1800000, count: 145 },
    { date: "03", amount: 1600000, count: 128 },
    { date: "04", amount: 2200000, count: 180 },
    { date: "05", amount: 1900000, count: 152 },
    { date: "06", amount: 2100000, count: 168 },
    { date: "07", amount: 2500000, count: 200 },
    { date: "08", amount: 2300000, count: 185 },
    { date: "09", amount: 2700000, count: 215 },
    { date: "10", amount: 2400000, count: 192 },
    { date: "11", amount: 2800000, count: 224 },
    { date: "12", amount: 2600000, count: 208 },
    { date: "13", amount: 2900000, count: 232 },
    { date: "14", amount: 2700000, count: 216 },
    { date: "15", amount: 3100000, count: 248 },
  ];

  const masterStats = [
    { name: "Orange Money", transactions: 45000, revenue: 5500000 },
    { name: "MTN Mobile Money", transactions: 38000, revenue: 3800000 },
    { name: "Airtel Money", transactions: 25000, revenue: 2500000 },
    { name: "Moov Money", transactions: 12000, revenue: 1200000 },
    { name: "Wave", transactions: 5000, revenue: 500000 },
  ];

  const maxAmount = Math.max(...transactionData.map((d) => d.amount));

  return (
    <DashboardLayout breadcrumbTitle="Rapports">
      <div className="space-y-6">
        {/* Filtres */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                <CardTitle>Filtres de Rapports</CardTitle>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <Select value={dateRange} onValueChange={setDateRange}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Aujourd'hui</SelectItem>
                      <SelectItem value="week">Cette semaine</SelectItem>
                      <SelectItem value="month">Ce mois</SelectItem>
                      <SelectItem value="quarter">Ce trimestre</SelectItem>
                      <SelectItem value="year">Cette année</SelectItem>
                      <SelectItem value="custom">Personnalisé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="overview">Vue d'ensemble</SelectItem>
                    <SelectItem value="transactions">Transactions</SelectItem>
                    <SelectItem value="financial">Financier</SelectItem>
                    <SelectItem value="users">Utilisateurs</SelectItem>
                    <SelectItem value="agents">Agents</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={masterFilter} onValueChange={setMasterFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Tous les Masters" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les Masters</SelectItem>
                    <SelectItem value="1">Orange Money</SelectItem>
                    <SelectItem value="2">MTN Mobile Money</SelectItem>
                    <SelectItem value="3">Airtel Money</SelectItem>
                    <SelectItem value="4">Moov Money</SelectItem>
                  </SelectContent>
                </Select>
                <Button>
                  <Download className="w-4 h-4 mr-2" />
                  Exporter
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Statistiques Globales */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Transactions
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalTransactions.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+{stats.growthRate}%</span> vs
                mois dernier
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenus</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(stats.totalRevenue / 1000000).toFixed(1)}M FCFA
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+15.2%</span> vs mois dernier
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Utilisateurs
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalUsers.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.3%</span> nouveaux ce mois
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Montant Moyen
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.avgTransactionAmount.toLocaleString()} FCFA
              </div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+2.1%</span> par transaction
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Taux Réussite
              </CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98.5%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+0.2%</span> réussite
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Graphique des Transactions */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart className="h-5 w-5" />
                <CardTitle>Évolution des Transactions</CardTitle>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-end justify-between gap-2">
              {transactionData.map((item, index) => (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center gap-1 group hover:opacity-80 transition-opacity"
                >
                  <div className="w-full flex items-end justify-center h-full">
                    <div
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t hover:from-blue-600 hover:to-blue-400 transition-colors cursor-pointer relative"
                      style={{
                        height: `${(item.amount / maxAmount) * 100}%`,
                      }}
                      title={`${item.amount.toLocaleString()} FCFA - ${
                        item.count
                      } transactions`}
                    >
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block text-xs font-semibold whitespace-nowrap">
                        {(item.amount / 1000).toFixed(0)}K
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Répartition par Master */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                <CardTitle>Répartition par Master</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {masterStats.map((master, index) => {
                  const total = masterStats.reduce(
                    (sum, m) => sum + m.revenue,
                    0
                  );
                  const percentage = (master.revenue / total) * 100;
                  const colors = [
                    "bg-blue-500",
                    "bg-green-500",
                    "bg-purple-500",
                    "bg-orange-500",
                    "bg-red-500",
                  ];
                  return (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{master.name}</span>
                        <span className="text-muted-foreground">
                          {percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${colors[index]} transition-all`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>
                          {master.transactions.toLocaleString()} transactions
                        </span>
                        <span>
                          {(master.revenue / 1000000).toFixed(1)}M FCFA
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Top Performers */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <CardTitle>Top Performances</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg border ">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-white font-bold">
                      1
                    </div>
                    <div>
                      <div className="font-semibold">Orange Money</div>
                      <div className="text-xs text-muted-foreground">
                        55M FCFA • 45K transactions
                      </div>
                    </div>
                  </div>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border ">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div>
                      <div className="font-semibold">MTN Mobile Money</div>
                      <div className="text-xs text-muted-foreground">
                        38M FCFA • 38K transactions
                      </div>
                    </div>
                  </div>
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg border ">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-white font-bold">
                      3
                    </div>
                    <div>
                      <div className="font-semibold">Airtel Money</div>
                      <div className="text-xs text-muted-foreground">
                        25M FCFA • 25K transactions
                      </div>
                    </div>
                  </div>
                  <TrendingDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Détails des Rapports */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                <CardTitle>Détails des Transactions</CardTitle>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Excel
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  CSV
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Résumé Quotidien */}
              <div>
                <h4 className="font-semibold mb-3">Résumé Quotidien</h4>
                <div className="grid grid-cols-4 gap-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Transactions
                    </div>
                    <div className="text-2xl font-bold mt-1">8,340</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground">Volume</div>
                    <div className="text-2xl font-bold mt-1">83.4M</div>
                    <div className="text-xs text-green-600 mt-1">+12.5%</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground">Taux</div>
                    <div className="text-2xl font-bold mt-1">98.7%</div>
                    <div className="text-xs text-green-600 mt-1">+0.3%</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-sm text-muted-foreground">
                      Temps Moyen
                    </div>
                    <div className="text-2xl font-bold mt-1">2.3s</div>
                    <div className="text-xs text-red-600 mt-1">-5.2%</div>
                  </div>
                </div>
              </div>

              {/* Statistiques par Type */}
              <div>
                <h4 className="font-semibold mb-3">Par Type de Transaction</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Transferts</span>
                      <span className="text-sm text-muted-foreground">45%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div
                        className="h-full bg-blue-500 rounded-full"
                        style={{ width: "45%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      56,250 transactions
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Paiements</span>
                      <span className="text-sm text-muted-foreground">35%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div
                        className="h-full bg-green-500 rounded-full"
                        style={{ width: "35%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      43,750 transactions
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Retraits</span>
                      <span className="text-sm text-muted-foreground">15%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: "15%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      18,750 transactions
                    </div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Dépôts</span>
                      <span className="text-sm text-muted-foreground">5%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div
                        className="h-full bg-orange-500 rounded-full"
                        style={{ width: "5%" }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      6,250 transactions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
