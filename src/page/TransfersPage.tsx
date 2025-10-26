import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
  ArrowUpDown,
  Plus,
  Search,
  TrendingUp,
  TrendingDown,
  Wallet,
  Users,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

interface Transfer {
  id: string;
  transfer_id: string;
  from_user: string;
  from_user_name: string;
  to_user: string;
  to_user_name: string;
  amount: number;
  notes?: string;
  status: "completed" | "pending" | "cancelled";
  created_date: string;
  type: "allocation" | "payment";
}

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  balance: number;
  role: string;
}

export function TransfersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    to_user: "",
    amount: "",
    notes: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  // Mock current user
  const currentUser = {
    email: "agent@agency.com",
    name: "Marie Diallo",
    balance: 5000000,
    role: "agent",
  };

  // Mock users list (recipients)
  const availableUsers: User[] = [
    {
      id: "1",
      email: "cashier1@agency.com",
      name: "Jean Kouassi",
      phone: "+225 07 00 00 0000",
      balance: 2500000,
      role: "caissier",
    },
    {
      id: "2",
      email: "cashier2@agency.com",
      name: "Kouassi Yao",
      phone: "+225 05 22 22 2222",
      balance: 1800000,
      role: "caissier",
    },
    {
      id: "3",
      email: "cashier3@agency.com",
      name: "Amadou Diallo",
      phone: "+221 77 00 00 0000",
      balance: 500000,
      role: "caissier",
    },
    {
      id: "4",
      email: "supervisor@agency.com",
      name: "Binta Traore",
      phone: "+226 70 00 00 00",
      balance: 10000000,
      role: "supervisor",
    },
  ];

  // Mock transfers data
  const transfers: Transfer[] = [
    {
      id: "1",
      transfer_id: "TFR-2024011501",
      from_user: "agent@agency.com",
      from_user_name: "Marie Diallo",
      to_user: "cashier1@agency.com",
      to_user_name: "Jean Kouassi",
      amount: 500000,
      notes: "Allocation pour opérations",
      status: "completed",
      created_date: "2024-01-15T14:30:00",
      type: "allocation",
    },
    {
      id: "2",
      transfer_id: "TFR-2024011402",
      from_user: "cashier1@agency.com",
      from_user_name: "Jean Kouassi",
      to_user: "agent@agency.com",
      to_user_name: "Marie Diallo",
      amount: 250000,
      notes: "Versement solde",
      status: "completed",
      created_date: "2024-01-14T16:00:00",
      type: "allocation",
    },
    {
      id: "3",
      transfer_id: "TFR-2024011303",
      from_user: "agent@agency.com",
      from_user_name: "Marie Diallo",
      to_user: "cashier2@agency.com",
      to_user_name: "Kouassi Yao",
      amount: 300000,
      notes: "Financement opérations",
      status: "completed",
      created_date: "2024-01-13T10:15:00",
      type: "allocation",
    },
    {
      id: "4",
      transfer_id: "TFR-2024011204",
      from_user: "supervisor@agency.com",
      from_user_name: "Binta Traore",
      to_user: "agent@agency.com",
      to_user_name: "Marie Diallo",
      amount: 2000000,
      notes: "Fonds de caisse",
      status: "completed",
      created_date: "2024-01-12T09:00:00",
      type: "allocation",
    },
    {
      id: "5",
      transfer_id: "TFR-2024011105",
      from_user: "agent@agency.com",
      from_user_name: "Marie Diallo",
      to_user: "cashier3@agency.com",
      to_user_name: "Amadou Diallo",
      amount: 150000,
      status: "pending",
      created_date: "2024-01-11T15:30:00",
      type: "allocation",
    },
  ];

  const myTransfers = transfers.filter(
    (t) => t.from_user === currentUser.email || t.to_user === currentUser.email
  );

  const filteredTransfers = myTransfers.filter((transfer) => {
    const matchesSearch =
      transfer.transfer_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.from_user_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transfer.to_user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.notes?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || transfer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sentAmount = myTransfers
    .filter(
      (t) => t.from_user === currentUser.email && t.status === "completed"
    )
    .reduce((sum, t) => sum + t.amount, 0);

  const receivedAmount = myTransfers
    .filter((t) => t.to_user === currentUser.email && t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const amount = parseFloat(formData.amount);

    if (amount <= 0) {
      setError("Le montant doit être supérieur à 0");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (amount > currentUser.balance) {
      setError("Solde insuffisant");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (!formData.to_user) {
      setError("Veuillez sélectionner un destinataire");
      setTimeout(() => setError(null), 3000);
      return;
    }

    setProcessing(true);

    // Simulate transfer
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setFormData({ to_user: "", amount: "", notes: "" });
        setShowForm(false);
      }, 2000);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed: "bg-green-500/10 text-green-700 border-green-500/20",
      pending: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
      cancelled: "bg-red-500/10 text-red-700 border-red-500/20",
    };
    return colors[status as keyof typeof colors] || "";
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      completed: "Terminé",
      pending: "En attente",
      cancelled: "Annulé",
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "cancelled":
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
    <DashboardLayout breadcrumbTitle="Transferts">
      <div className="space-y-6">
        {/* Solde et Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mon Solde</CardTitle>
              <Wallet className="h-4 w-4" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {currentUser.balance.toLocaleString()} XOF
              </div>
              <p className="text-xs opacity-90">{currentUser.name}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Montant Envoyé
              </CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {sentAmount.toLocaleString()} XOF
              </div>
              <p className="text-xs text-muted-foreground">
                {
                  myTransfers.filter(
                    (t) =>
                      t.from_user === currentUser.email &&
                      t.status === "completed"
                  ).length
                }{" "}
                transferts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Montant Reçu
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {receivedAmount.toLocaleString()} XOF
              </div>
              <p className="text-xs text-muted-foreground">
                {
                  myTransfers.filter(
                    (t) =>
                      t.to_user === currentUser.email &&
                      t.status === "completed"
                  ).length
                }{" "}
                transferts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Transferts
              </CardTitle>
              <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myTransfers.length}</div>
              <p className="text-xs text-muted-foreground">
                {myTransfers.filter((t) => t.status === "completed").length}{" "}
                complétés
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex justify-end">
          <Button size="lg" onClick={() => setShowForm(true)}>
            <Plus className="w-5 h-5 mr-2" />
            Nouveau Transfert
          </Button>
        </div>

        {/* Formulaire de Transfert */}
        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle>Nouveau Transfert</CardTitle>
            </CardHeader>
            <CardContent>
              {success && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-semibold text-green-900">
                      Transfert effectué avec succès
                    </p>
                    <p className="text-sm text-green-700">
                      Les fonds ont été transférés
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                  <XCircle className="w-5 h-5 text-red-600" />
                  <p className="font-semibold text-red-900">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="to_user">Destinataire *</Label>
                  <Select
                    value={formData.to_user}
                    onValueChange={(value) =>
                      setFormData({ ...formData, to_user: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un destinataire" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableUsers
                        .filter((u) => u.email !== currentUser.email)
                        .map((user) => (
                          <SelectItem key={user.id} value={user.email}>
                            {user.name} ({user.email})
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="amount">Montant (XOF) *</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="100000"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    required
                    disabled={processing}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Solde disponible: {currentUser.balance.toLocaleString()} XOF
                  </p>
                </div>

                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Notes additionnelles..."
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    rows={3}
                    disabled={processing}
                  />
                </div>

                {formData.amount && (
                  <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Nouveau solde après transfert:
                      </span>
                      <span className="font-bold text-blue-600">
                        {(
                          currentUser.balance - parseFloat(formData.amount) || 0
                        ).toLocaleString()}{" "}
                        XOF
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowForm(false);
                      setFormData({ to_user: "", amount: "", notes: "" });
                    }}
                    disabled={processing}
                  >
                    Annuler
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={processing}
                  >
                    {processing ? "Traitement..." : "Confirmer le Transfert"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Filtres et Liste */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un transfert..."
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
                      <SelectItem value="cancelled">Annulé</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Direction</TableHead>
                  <TableHead>Expéditeur</TableHead>
                  <TableHead>Destinataire</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTransfers.map((transfer) => {
                  const isOutgoing = transfer.from_user === currentUser.email;
                  return (
                    <TableRow key={transfer.id}>
                      <TableCell className="font-mono text-sm">
                        {transfer.transfer_id}
                      </TableCell>
                      <TableCell>
                        {isOutgoing ? (
                          <div className="flex items-center gap-1 text-red-600">
                            <ArrowLeft className="w-4 h-4" />
                            Sortant
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-green-600">
                            <ArrowRight className="w-4 h-4" />
                            Entrant
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {transfer.from_user_name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {transfer.from_user}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {transfer.to_user_name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {transfer.to_user}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div
                          className={`font-semibold ${
                            isOutgoing ? "text-red-600" : "text-green-600"
                          }`}
                        >
                          {isOutgoing ? "-" : "+"}
                          {transfer.amount.toLocaleString()} XOF
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {formatDate(transfer.created_date)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={getStatusColor(transfer.status)}
                        >
                          <div className="flex items-center gap-1">
                            {getStatusIcon(transfer.status)}
                            {getStatusLabel(transfer.status)}
                          </div>
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            {filteredTransfers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun transfert trouvé
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
