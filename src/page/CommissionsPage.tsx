import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Percent,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  Filter,
  Calculator,
  CheckCircle,
} from "lucide-react";

interface Commission {
  id: string;
  service_id: string;
  service_name: string;
  transaction_type: "deposit" | "withdrawal" | "transfer" | "payment";
  user_role: "caissier" | "agent" | "supervisor" | "admin";
  rate_type: "percentage" | "fixed";
  rate_value: number;
  min_amount: number;
  max_amount: number;
  status: "active" | "inactive";
}

export function CommissionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [transactionFilter, setTransactionFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingCommission, setEditingCommission] = useState<Commission | null>(
    null
  );

  const [formData, setFormData] = useState({
    service_id: "",
    service_name: "",
    transaction_type: "deposit",
    user_role: "caissier",
    rate_type: "percentage",
    rate_value: 0,
    min_amount: 0,
    max_amount: 10000000,
  });

  // Données mockées
  const commissions: Commission[] = [
    {
      id: "1",
      service_id: "1",
      service_name: "Orange Money",
      transaction_type: "deposit",
      user_role: "caissier",
      rate_type: "percentage",
      rate_value: 2.5,
      min_amount: 0,
      max_amount: 10000000,
      status: "active",
    },
    {
      id: "2",
      service_id: "1",
      service_name: "Orange Money",
      transaction_type: "withdrawal",
      user_role: "caissier",
      rate_type: "percentage",
      rate_value: 3.0,
      min_amount: 0,
      max_amount: 10000000,
      status: "active",
    },
    {
      id: "3",
      service_id: "2",
      service_name: "MTN Mobile Money",
      transaction_type: "deposit",
      user_role: "agent",
      rate_type: "percentage",
      rate_value: 1.8,
      min_amount: 10000,
      max_amount: 5000000,
      status: "active",
    },
    {
      id: "4",
      service_id: "3",
      service_name: "Virement Bancaire",
      transaction_type: "transfer",
      user_role: "supervisor",
      rate_type: "fixed",
      rate_value: 5000,
      min_amount: 0,
      max_amount: 100000000,
      status: "active",
    },
    {
      id: "5",
      service_id: "4",
      service_name: "Espèces",
      transaction_type: "payment",
      user_role: "caissier",
      rate_type: "percentage",
      rate_value: 1.5,
      min_amount: 0,
      max_amount: 5000000,
      status: "inactive",
    },
    {
      id: "6",
      service_id: "5",
      service_name: "Wave",
      transaction_type: "deposit",
      user_role: "agent",
      rate_type: "percentage",
      rate_value: 2.0,
      min_amount: 0,
      max_amount: 10000000,
      status: "active",
    },
  ];

  const services = Array.from(
    new Set(
      commissions.map((c) => ({ id: c.service_id, name: c.service_name }))
    )
  );

  const filteredCommissions = commissions.filter((commission) => {
    const matchesSearch =
      commission.service_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      commission.transaction_type
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      commission.user_role.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesService =
      serviceFilter === "all" || commission.service_id === serviceFilter;

    const matchesTransaction =
      transactionFilter === "all" ||
      commission.transaction_type === transactionFilter;

    const matchesRole =
      roleFilter === "all" || commission.user_role === roleFilter;

    return matchesSearch && matchesService && matchesTransaction && matchesRole;
  });

  const totalCommissions = commissions.length;
  const activeCommissions = commissions.filter(
    (c) => c.status === "active"
  ).length;

  const handleEdit = (commission: Commission) => {
    setEditingCommission(commission);
    setFormData({
      service_id: commission.service_id,
      service_name: commission.service_name,
      transaction_type: commission.transaction_type,
      user_role: commission.user_role,
      rate_type: commission.rate_type,
      rate_value: commission.rate_value,
      min_amount: commission.min_amount,
      max_amount: commission.max_amount,
    });
    setShowDialog(true);
  };

  const handleDelete = (commission: Commission) => {
    console.log("Supprimer commission:", commission);
  };

  const resetForm = () => {
    setFormData({
      service_id: "",
      service_name: "",
      transaction_type: "deposit",
      user_role: "caissier",
      rate_type: "percentage",
      rate_value: 0,
      min_amount: 0,
      max_amount: 10000000,
    });
    setEditingCommission(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setShowDialog(false);
    resetForm();
  };

  const getTransactionTypeBadge = (type: string) => {
    const badges = {
      deposit: "bg-green-500/10 text-green-700 border-green-500/20",
      withdrawal: "bg-red-500/10 text-red-700 border-red-500/20",
      transfer: "bg-blue-500/10 text-blue-700 border-blue-500/20",
      payment: "bg-purple-500/10 text-purple-700 border-purple-500/20",
    };
    return badges[type as keyof typeof badges] || "";
  };

  const getTransactionTypeLabel = (type: string) => {
    const labels = {
      deposit: "Dépôt",
      withdrawal: "Retrait",
      transfer: "Transfert",
      payment: "Paiement",
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      caissier: "Caissier",
      agent: "Agent",
      supervisor: "Superviseur",
      admin: "Administrateur",
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getStatusColor = (status: string) => {
    return status === "active"
      ? "bg-green-500/10 text-green-700 border-green-500/20"
      : "bg-red-500/10 text-red-700 border-red-500/20";
  };

  const formatRate = (commission: Commission) => {
    if (commission.rate_type === "percentage") {
      return `${commission.rate_value}%`;
    }
    return `${commission.rate_value.toLocaleString()} XOF`;
  };

  return (
    <DashboardLayout breadcrumbTitle="Commissions">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Configurations
              </CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCommissions}</div>
              <p className="text-xs text-muted-foreground">
                {activeCommissions} actives
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Configurations Actives
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeCommissions}</div>
              <p className="text-xs text-muted-foreground">
                {((activeCommissions / totalCommissions) * 100).toFixed(0)}% du
                total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taux Moyen</CardTitle>
              <Calculator className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.3%</div>
              <p className="text-xs text-muted-foreground">
                Toutes transactions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Commissions Total
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8.5M XOF</div>
              <p className="text-xs text-muted-foreground">Ce mois</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher une commission..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select
                    value={serviceFilter}
                    onValueChange={setServiceFilter}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les services</SelectItem>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          {service.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={transactionFilter}
                    onValueChange={setTransactionFilter}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Transaction" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="deposit">Dépôt</SelectItem>
                      <SelectItem value="withdrawal">Retrait</SelectItem>
                      <SelectItem value="transfer">Transfert</SelectItem>
                      <SelectItem value="payment">Paiement</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les rôles</SelectItem>
                      <SelectItem value="caissier">Caissier</SelectItem>
                      <SelectItem value="agent">Agent</SelectItem>
                      <SelectItem value="supervisor">Superviseur</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button size="lg" onClick={() => setShowDialog(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Créer une Commission
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Type Transaction</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead>Taux</TableHead>
                  <TableHead>Fourchette</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCommissions.map((commission) => (
                  <TableRow key={commission.id}>
                    <TableCell className="font-medium">
                      {commission.service_name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getTransactionTypeBadge(
                          commission.transaction_type
                        )}
                      >
                        {getTransactionTypeLabel(commission.transaction_type)}
                      </Badge>
                    </TableCell>
                    <TableCell>{getRoleLabel(commission.user_role)}</TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        {formatRate(commission)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {commission.rate_type === "percentage"
                          ? "Pourcentage"
                          : "Fixe"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {commission.min_amount > 0
                          ? `${(commission.min_amount / 1000).toFixed(0)}K - `
                          : "0 - "}
                        {(commission.max_amount / 1000000).toFixed(1)}M XOF
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(commission.status)}
                      >
                        {commission.status === "active" ? "Actif" : "Inactif"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(commission)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(commission)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredCommissions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucune commission trouvée
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de création/édition */}
        <Dialog
          open={showDialog}
          onOpenChange={(open) => {
            setShowDialog(open);
            if (!open) resetForm();
          }}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingCommission
                  ? "Modifier la Commission"
                  : "Créer une Commission"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="service_id">Service *</Label>
                  <Select
                    value={formData.service_id}
                    onValueChange={(value) => {
                      const selectedService = services.find(
                        (s) => s.id === value
                      );
                      setFormData({
                        ...formData,
                        service_id: value,
                        service_name: selectedService?.name || "",
                      });
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un service" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service.id} value={service.id}>
                          {service.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="transaction_type">
                    Type de Transaction *
                  </Label>
                  <Select
                    value={formData.transaction_type}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, transaction_type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="deposit">Dépôt</SelectItem>
                      <SelectItem value="withdrawal">Retrait</SelectItem>
                      <SelectItem value="transfer">Transfert</SelectItem>
                      <SelectItem value="payment">Paiement</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="user_role">Rôle Utilisateur *</Label>
                  <Select
                    value={formData.user_role}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, user_role: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="caissier">Caissier</SelectItem>
                      <SelectItem value="agent">Agent</SelectItem>
                      <SelectItem value="supervisor">Superviseur</SelectItem>
                      <SelectItem value="admin">Administrateur</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rate_type">Type de Taux *</Label>
                  <Select
                    value={formData.rate_type}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, rate_type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Pourcentage</SelectItem>
                      <SelectItem value="fixed">Fixe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="rate_value">
                    Valeur du Taux * (
                    {formData.rate_type === "percentage" ? "%" : "XOF"})
                  </Label>
                  <Input
                    id="rate_value"
                    type="number"
                    step={formData.rate_type === "percentage" ? "0.1" : "1"}
                    value={formData.rate_value}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        rate_value: parseFloat(e.target.value),
                      })
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="min_amount">Montant Minimum (XOF)</Label>
                  <Input
                    id="min_amount"
                    type="number"
                    value={formData.min_amount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        min_amount: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="max_amount">Montant Maximum (XOF)</Label>
                  <Input
                    id="max_amount"
                    type="number"
                    value={formData.max_amount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        max_amount: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDialog(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">
                  {editingCommission ? "Mettre à jour" : "Créer la Commission"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
