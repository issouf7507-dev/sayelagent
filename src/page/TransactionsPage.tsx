import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Download,
  TrendingUp,
  DollarSign,
  Percent,
  Filter,
  Calendar,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

interface Transaction {
  id: string;
  transaction_id: string;
  type: string;
  amount: number;
  customer_name: string;
  customer_phone: string;
  status: "completed" | "pending" | "failed" | "cancelled";
  commission_amount: number;
  balance_before: number;
  balance_after: number;
  created_date: string;
  notes?: string;
}

export function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // Données mockées
  const transactions: Transaction[] = [
    {
      id: "1",
      transaction_id: "TXN-2024011501",
      type: "deposit",
      amount: 100000,
      customer_name: "Marie Kouadio",
      customer_phone: "+225 07 11 11 1111",
      status: "completed",
      commission_amount: 1000,
      balance_before: 2400000,
      balance_after: 2500000,
      created_date: "2024-01-15T14:30:00",
      notes: "Dépôt effectué",
    },
    {
      id: "2",
      transaction_id: "TXN-2024011502",
      type: "withdrawal",
      amount: 50000,
      customer_name: "Kouassi Yao",
      customer_phone: "+225 05 22 22 2222",
      status: "completed",
      commission_amount: 500,
      balance_before: 2500000,
      balance_after: 2450000,
      created_date: "2024-01-15T15:15:00",
    },
    {
      id: "3",
      transaction_id: "TXN-2024011408",
      type: "recharge",
      amount: 5000,
      customer_name: "Amadou Diallo",
      customer_phone: "+221 77 00 00 0000",
      status: "completed",
      commission_amount: 50,
      balance_before: 2455000,
      balance_after: 2450000,
      created_date: "2024-01-14T10:00:00",
      notes: "Orange CI - 5000 FCFA",
    },
    {
      id: "4",
      transaction_id: "TXN-2024011407",
      type: "transfer",
      amount: 25000,
      customer_name: "Binta Traore",
      customer_phone: "+226 70 00 00 00",
      status: "pending",
      commission_amount: 250,
      balance_before: 2480000,
      balance_after: 2455000,
      created_date: "2024-01-14T09:30:00",
    },
    {
      id: "5",
      transaction_id: "TXN-2024011305",
      type: "withdrawal",
      amount: 75000,
      customer_name: "Fatou Sarr",
      customer_phone: "+221 76 11 11 1111",
      status: "failed",
      commission_amount: 0,
      balance_before: 2480000,
      balance_after: 2480000,
      created_date: "2024-01-13T16:45:00",
      notes: "Échec de connexion",
    },
    {
      id: "6",
      transaction_id: "TXN-2024011203",
      type: "deposit",
      amount: 200000,
      customer_name: "Youssouf Coulibaly",
      customer_phone: "+223 70 00 00 00",
      status: "completed",
      commission_amount: 2000,
      balance_before: 2280000,
      balance_after: 2480000,
      created_date: "2024-01-12T11:20:00",
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.customer_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.customer_phone.includes(searchTerm) ||
      transaction.transaction_id
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || transaction.status === statusFilter;

    const matchesType = typeFilter === "all" || transaction.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  const stats = {
    total: transactions.length,
    completed: transactions.filter((t) => t.status === "completed").length,
    totalAmount: transactions
      .filter((t) => t.status === "completed")
      .reduce((sum, t) => sum + (t.amount || 0), 0),
    totalCommission: transactions
      .filter((t) => t.status === "completed")
      .reduce((sum, t) => sum + (t.commission_amount || 0), 0),
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-green-500/10 text-green-700 border-green-500/20",
      pending: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
      failed: "bg-red-500/10 text-red-700 border-red-500/20",
      cancelled: "bg-gray-500/10 text-gray-700 border-gray-500/20",
    };
    return colors[status as keyof typeof colors] || "";
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      completed: "Terminé",
      pending: "En attente",
      failed: "Échoué",
      cancelled: "Annulé",
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      deposit: "Dépôt",
      withdrawal: "Retrait",
      transfer: "Transfert",
      recharge: "Recharge",
      bill_payment: "Paiement Facture",
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "failed":
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("fr-FR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <DashboardLayout breadcrumbTitle="Mes Transactions">
      <div className="space-y-6">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Transactions
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completed} complétées
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Montant Total
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(stats.totalAmount / 1000).toFixed(0)}K XOF
              </div>
              <p className="text-xs text-muted-foreground">
                Transactions complétées
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Commissions Total
              </CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(stats.totalCommission / 1000).toFixed(0)}K XOF
              </div>
              <p className="text-xs text-muted-foreground">Gagnées ce mois</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Taux de Réussite
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.total > 0
                  ? ((stats.completed / stats.total) * 100).toFixed(0)
                  : 0}
                %
              </div>
              <p className="text-xs text-muted-foreground">
                {stats.completed}/{stats.total} réussies
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et Recherche */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher une transaction..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les statuts</SelectItem>
                      <SelectItem value="completed">Terminé</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="failed">Échoué</SelectItem>
                      <SelectItem value="cancelled">Annulé</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="deposit">Dépôt</SelectItem>
                      <SelectItem value="withdrawal">Retrait</SelectItem>
                      <SelectItem value="transfer">Transfert</SelectItem>
                      <SelectItem value="recharge">Recharge</SelectItem>
                      <SelectItem value="bill_payment">Paiement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button>
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Transaction</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Commission</TableHead>
                  <TableHead>Solde Avant/Après</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransactions.map((transaction) => (
                  <TableRow key={transaction.id}>
                    <TableCell className="font-mono text-sm">
                      {transaction.transaction_id}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {getTypeLabel(transaction.type)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">
                          {transaction.customer_name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {transaction.customer_phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        {transaction.amount.toLocaleString()} XOF
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-green-600 font-semibold">
                        +{transaction.commission_amount.toLocaleString()} XOF
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs">
                        <div className="text-muted-foreground">
                          Avant: {transaction.balance_before.toLocaleString()}
                        </div>
                        <div className="font-semibold">
                          Après: {transaction.balance_after.toLocaleString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {formatDate(transaction.created_date)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(transaction.status)}
                      >
                        <div className="flex items-center gap-1">
                          {getStatusIcon(transaction.status)}
                          {getStatusLabel(transaction.status)}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredTransactions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucune transaction trouvée
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
