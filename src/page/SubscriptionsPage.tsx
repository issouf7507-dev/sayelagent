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
  CreditCard,
  Search,
  Edit,
  Trash2,
  Eye,
  Crown,
  CheckCircle,
  TrendingUp,
  Filter,
  Calendar,
  DollarSign,
} from "lucide-react";

interface Subscription {
  id: string;
  master_name: string;
  plan: "starter" | "professional" | "enterprise";
  duration_months: number;
  start_date: string;
  end_date: string;
  status: "active" | "expired" | "cancelled" | "pending";
  payment_method: string;
  payment_reference: string;
  amount: number;
  notes?: string;
}

interface Plan {
  id: string;
  name: "starter" | "professional" | "enterprise";
  display_name: string;
  price_monthly: number;
  price_yearly: number;
  features: string[];
  max_agencies: number;
  max_users: number;
  commission_rate: number;
}

export function SubscriptionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingSubscription, setEditingSubscription] =
    useState<Subscription | null>(null);

  const [formData, setFormData] = useState({
    plan: "starter",
    duration_months: 1,
    payment_method: "bank_transfer",
    payment_reference: "",
    notes: "",
  });

  const availablePlans: Plan[] = [
    {
      id: "starter",
      name: "starter",
      display_name: "Starter",
      price_monthly: 500000,
      price_yearly: 5000000,
      features: [
        "Jusqu'à 5 agences",
        "Jusqu'à 50 utilisateurs",
        "Support technique",
        "Rapports de base",
      ],
      max_agencies: 5,
      max_users: 50,
      commission_rate: 3.5,
    },
    {
      id: "professional",
      name: "professional",
      display_name: "Professional",
      price_monthly: 1500000,
      price_yearly: 15000000,
      features: [
        "Jusqu'à 20 agences",
        "Jusqu'à 200 utilisateurs",
        "Support prioritaire",
        "Rapports avancés",
        "API Access",
      ],
      max_agencies: 20,
      max_users: 200,
      commission_rate: 2.5,
    },
    {
      id: "enterprise",
      name: "enterprise",
      display_name: "Enterprise",
      price_monthly: 5000000,
      price_yearly: 50000000,
      features: [
        "Agences illimitées",
        "Utilisateurs illimités",
        "Support 24/7",
        "Rapports personnalisés",
        "API illimité",
        "Accompagnement dédié",
      ],
      max_agencies: -1,
      max_users: -1,
      commission_rate: 1.5,
    },
  ];

  // Données mockées
  const subscriptions: Subscription[] = [
    {
      id: "1",
      master_name: "Orange Money",
      plan: "enterprise",
      duration_months: 12,
      start_date: "2024-01-01",
      end_date: "2024-12-31",
      status: "active",
      payment_method: "bank_transfer",
      payment_reference: "TRF-2024-001",
      amount: 50000000,
      notes: "Paiement annuel effectué",
    },
    {
      id: "2",
      master_name: "MTN Mobile Money",
      plan: "professional",
      duration_months: 6,
      start_date: "2024-01-15",
      end_date: "2024-07-15",
      status: "active",
      payment_method: "mobile_money",
      payment_reference: "MM-2024-015",
      amount: 15000000,
    },
    {
      id: "3",
      master_name: "Airtel Money",
      plan: "professional",
      duration_months: 3,
      start_date: "2023-10-01",
      end_date: "2023-12-31",
      status: "expired",
      payment_method: "bank_transfer",
      payment_reference: "TRF-2023-125",
      amount: 4500000,
    },
    {
      id: "4",
      master_name: "Moov Money",
      plan: "starter",
      duration_months: 1,
      start_date: "2024-01-01",
      end_date: "2024-02-01",
      status: "active",
      payment_method: "credit_card",
      payment_reference: "CC-2024-045",
      amount: 500000,
    },
    {
      id: "5",
      master_name: "Wave",
      plan: "starter",
      duration_months: 1,
      start_date: "2023-12-01",
      end_date: "2023-12-31",
      status: "cancelled",
      payment_method: "bank_transfer",
      payment_reference: "TRF-2023-089",
      amount: 500000,
      notes: "Annulé par le client",
    },
  ];

  const filteredSubscriptions = subscriptions.filter((sub) => {
    const matchesSearch =
      sub.master_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.payment_reference.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPlan = planFilter === "all" || sub.plan === planFilter;

    const matchesStatus = statusFilter === "all" || sub.status === statusFilter;

    return matchesSearch && matchesPlan && matchesStatus;
  });

  const totalSubscriptions = subscriptions.length;
  const activeSubscriptions = subscriptions.filter(
    (s) => s.status === "active"
  ).length;
  const totalRevenue = subscriptions.reduce((sum, s) => sum + s.amount, 0);

  const handleEdit = (sub: Subscription) => {
    setEditingSubscription(sub);
    setFormData({
      plan: sub.plan,
      duration_months: sub.duration_months,
      payment_method: sub.payment_method,
      payment_reference: sub.payment_reference,
      notes: sub.notes || "",
    });
    setShowDialog(true);
  };

  const handleDelete = (sub: Subscription) => {
    console.log("Supprimer abonnement:", sub);
  };

  const resetForm = () => {
    setFormData({
      plan: "starter",
      duration_months: 1,
      payment_method: "bank_transfer",
      payment_reference: "",
      notes: "",
    });
    setEditingSubscription(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setShowDialog(false);
    resetForm();
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-500/10 text-green-700 border-green-500/20",
      expired: "bg-red-500/10 text-red-700 border-red-500/20",
      cancelled: "bg-gray-500/10 text-gray-700 border-gray-500/20",
      pending: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
    };
    return colors[status as keyof typeof colors] || "";
  };

  const getPlanBadge = (plan: string) => {
    const plans = {
      starter: "bg-gray-500/10 text-gray-700 border-gray-500/20",
      professional: "bg-blue-500/10 text-blue-700 border-blue-500/20",
      enterprise: "bg-purple-500/10 text-purple-700 border-purple-500/20",
    };
    return plans[plan as keyof typeof plans] || "";
  };

  const getPlanLabel = (plan: string) => {
    const labels = {
      starter: "Starter",
      professional: "Professional",
      enterprise: "Enterprise",
    };
    return labels[plan as keyof typeof labels] || plan;
  };

  const getPaymentMethodLabel = (method: string) => {
    const labels = {
      bank_transfer: "Virement Bancaire",
      mobile_money: "Mobile Money",
      credit_card: "Carte de Crédit",
    };
    return labels[method as keyof typeof labels] || method;
  };

  const calculatePrice = () => {
    const selectedPlan = availablePlans.find((p) => p.name === formData.plan);
    if (!selectedPlan) return 0;

    if (formData.duration_months >= 12) {
      return (
        selectedPlan.price_yearly * Math.floor(formData.duration_months / 12)
      );
    }
    return selectedPlan.price_monthly * formData.duration_months;
  };

  return (
    <DashboardLayout breadcrumbTitle="Abonnements">
      <div className="space-y-6">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Abonnements
              </CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                {activeSubscriptions} actifs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Actifs</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                {((activeSubscriptions / totalSubscriptions) * 100).toFixed(0)}%
                du total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Revenus Totaux
              </CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalRevenue / 1000000).toFixed(1)}M XOF
              </div>
              <p className="text-xs text-muted-foreground">
                Tous les abonnements
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Revenus Mensuels
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15.2M XOF</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.3%</span> ce mois
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Plans Disponibles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {availablePlans.map((plan) => (
            <Card key={plan.id} className="relative">
              {plan.name === "enterprise" && (
                <Badge className="absolute top-3 right-3 bg-purple-500">
                  <Crown className="w-3 h-3 mr-1" />
                  Populaire
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.display_name}</CardTitle>
                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">
                      {(plan.price_monthly / 1000).toFixed(0)}K XOF
                    </span>
                    <span className="text-muted-foreground">/mois</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    ou {(plan.price_yearly / 1000000).toFixed(0)}M XOF/an
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>
                    {plan.max_agencies === -1
                      ? "Agences"
                      : `Jusqu'à ${plan.max_agencies}`}{" "}
                    agences
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span>
                    {plan.max_users === -1
                      ? "Utilisateurs"
                      : `Jusqu'à ${plan.max_users}`}{" "}
                    utilisateurs
                  </span>
                </div>
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>{feature}</span>
                  </div>
                ))}
                <Button
                  className="w-full mt-6"
                  variant={plan.name === "enterprise" ? "default" : "outline"}
                  onClick={() => {
                    setFormData({ ...formData, plan: plan.name as any });
                    setShowDialog(true);
                  }}
                >
                  Choisir ce plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filtres et Liste */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un abonnement..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={planFilter} onValueChange={setPlanFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les plans</SelectItem>
                      <SelectItem value="starter">Starter</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="expired">Expiré</SelectItem>
                      <SelectItem value="cancelled">Annulé</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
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
                  <TableHead>Master</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Durée</TableHead>
                  <TableHead>Période</TableHead>
                  <TableHead>Paiement</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubscriptions.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">
                      {sub.master_name}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getPlanBadge(sub.plan)}
                      >
                        {getPlanLabel(sub.plan)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {sub.duration_months}{" "}
                      {sub.duration_months > 1 ? "mois" : "mois"}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          Du {sub.start_date}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Au {sub.end_date}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {getPaymentMethodLabel(sub.payment_method)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Ref: {sub.payment_reference}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        {(sub.amount / 1000000).toFixed(1)}M XOF
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(sub.status)}
                      >
                        {sub.status === "active"
                          ? "Actif"
                          : sub.status === "expired"
                          ? "Expiré"
                          : sub.status === "cancelled"
                          ? "Annulé"
                          : "En attente"}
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
                          onClick={() => handleEdit(sub)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(sub)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredSubscriptions.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun abonnement trouvé
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de création */}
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
                {editingSubscription
                  ? "Modifier l'Abonnement"
                  : "Créer un Nouvel Abonnement"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="plan">Plan d'Abonnement *</Label>
                <Select
                  value={formData.plan}
                  onValueChange={(value: any) =>
                    setFormData({ ...formData, plan: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availablePlans.map((plan) => (
                      <SelectItem key={plan.id} value={plan.name}>
                        {plan.display_name} -{" "}
                        {(plan.price_monthly / 1000).toFixed(0)}K XOF/mois
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="duration_months">Durée (mois) *</Label>
                <Input
                  id="duration_months"
                  type="number"
                  min="1"
                  max="24"
                  value={formData.duration_months}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      duration_months: parseInt(e.target.value),
                    })
                  }
                  required
                />
              </div>

              <div>
                <Label htmlFor="payment_method">Méthode de Paiement *</Label>
                <Select
                  value={formData.payment_method}
                  onValueChange={(value: any) =>
                    setFormData({ ...formData, payment_method: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank_transfer">
                      Virement Bancaire
                    </SelectItem>
                    <SelectItem value="mobile_money">Mobile Money</SelectItem>
                    <SelectItem value="credit_card">Carte de Crédit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="payment_reference">
                  Référence de Paiement *
                </Label>
                <Input
                  id="payment_reference"
                  value={formData.payment_reference}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      payment_reference: e.target.value,
                    })
                  }
                  placeholder="REF-2024-001"
                  required
                />
              </div>

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Notes additionnelles..."
                  rows={3}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-semibold text-blue-900">
                      Montant Total
                    </Label>
                    <p className="text-sm text-blue-700">
                      {calculatePrice().toLocaleString()} XOF
                    </p>
                  </div>
                  <div className="text-right">
                    <Label className="text-xs text-blue-600">
                      Durée: {formData.duration_months} mois
                    </Label>
                  </div>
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
                  {editingSubscription ? "Mettre à jour" : "Créer l'Abonnement"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
