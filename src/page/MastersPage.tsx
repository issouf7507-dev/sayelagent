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
  Building2,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Users,
  Globe,
  TrendingUp,
  Filter,
  Crown,
  ImageIcon,
  Upload,
  Mail,
} from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Master {
  id: string;
  name: string;
  code: string;
  company_name: string;
  country: string;
  city: string;
  address?: string;
  phone: string;
  email?: string;
  admin_email: string;
  subscription_plan: "starter" | "professional" | "enterprise";
  status: "active" | "inactive" | "pending" | "suspended";
  totalUsers: number;
  totalAgencies: number;
  totalTransactions: number;
  revenue: number;
  balance: number;
  balance_limit: number;
  commission_rate: number;
  logo?: string;
  createdDate: string;
}

interface FormData {
  name: string;
  code: string;
  company_name: string;
  country: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  admin_email: string;
  subscription_plan: "starter" | "professional" | "enterprise";
  status: "active" | "inactive" | "pending" | "suspended";
  balance: number;
  balance_limit: number;
  commission_rate: number;
}

export function MastersPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMaster, setEditingMaster] = useState<Master | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");

  const [formData, setFormData] = useState<FormData>({
    name: "",
    code: "",
    company_name: "",
    country: "Côte d'Ivoire",
    city: "",
    address: "",
    phone: "",
    email: "",
    admin_email: "",
    subscription_plan: "starter",
    status: "active",
    balance: 0,
    balance_limit: 0,
    commission_rate: 0,
  });

  // Données mockées
  const masters: Master[] = [
    {
      id: "1",
      name: "Orange Money",
      code: "MST-001",
      company_name: "Orange CI",
      country: "Côte d'Ivoire",
      city: "Abidjan",
      address: "Cocody, Abidjan",
      phone: "+225 07 00 00 0000",
      email: "contact@orange.ci",
      admin_email: "admin@orange.ci",
      subscription_plan: "enterprise",
      status: "active",
      totalUsers: 1250,
      totalAgencies: 25,
      totalTransactions: 145000,
      revenue: 12500000,
      balance: 5000000,
      balance_limit: 10000000,
      commission_rate: 2.5,
      createdDate: "2023-01-15",
    },
    {
      id: "2",
      name: "MTN Mobile Money",
      code: "MST-002",
      company_name: "MTN Sénégal",
      country: "Sénégal",
      city: "Dakar",
      address: "Point E, Dakar",
      phone: "+221 77 000 0000",
      email: "contact@mtn.sn",
      admin_email: "admin@mtn.sn",
      subscription_plan: "professional",
      status: "active",
      totalUsers: 980,
      totalAgencies: 20,
      totalTransactions: 112000,
      revenue: 9800000,
      balance: 4500000,
      balance_limit: 8000000,
      commission_rate: 3.0,
      createdDate: "2023-03-20",
    },
    {
      id: "3",
      name: "Airtel Money",
      code: "MST-003",
      company_name: "Airtel BF",
      country: "Burkina Faso",
      city: "Ouagadougou",
      address: "Zone du Bois, Ouaga",
      phone: "+226 70 00 00 00",
      email: "contact@airtel.bf",
      admin_email: "admin@airtel.bf",
      subscription_plan: "professional",
      status: "active",
      totalUsers: 750,
      totalAgencies: 15,
      totalTransactions: 89000,
      revenue: 7500000,
      balance: 3500000,
      balance_limit: 7000000,
      commission_rate: 2.8,
      createdDate: "2023-05-10",
    },
    {
      id: "4",
      name: "Moov Money",
      code: "MST-004",
      company_name: "Moov Togo",
      country: "Togo",
      city: "Lomé",
      address: "Centre-ville, Lomé",
      phone: "+228 90 00 00 00",
      email: "contact@moov.tg",
      admin_email: "admin@moov.tg",
      subscription_plan: "starter",
      status: "pending",
      totalUsers: 320,
      totalAgencies: 8,
      totalTransactions: 28000,
      revenue: 3200000,
      balance: 1500000,
      balance_limit: 3000000,
      commission_rate: 3.5,
      createdDate: "2024-01-08",
    },
    {
      id: "5",
      name: "Wave Sénégal",
      code: "MST-005",
      company_name: "Wave",
      country: "Sénégal",
      city: "Thiès",
      address: "Route de Thiès",
      phone: "+221 76 000 0000",
      email: "contact@wave.sn",
      admin_email: "admin@wave.sn",
      subscription_plan: "starter",
      status: "inactive",
      totalUsers: 580,
      totalAgencies: 12,
      totalTransactions: 45000,
      revenue: 5800000,
      balance: 2500000,
      balance_limit: 5000000,
      commission_rate: 2.2,
      createdDate: "2023-08-22",
    },
  ];

  const filteredMasters = masters.filter((master) => {
    const matchesSearch =
      master.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      master.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      master.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      master.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      master.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || master.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalMasters = masters.length;
  const activeMasters = masters.filter((m) => m.status === "active").length;
  const totalRevenue = masters.reduce((sum, m) => sum + m.revenue, 0);

  const handleEdit = (master: Master) => {
    setEditingMaster(master);
    setFormData({
      name: master.name,
      code: master.code,
      company_name: master.company_name,
      country: master.country,
      city: master.city,
      address: master.address || "",
      phone: master.phone,
      email: master.email || "",
      admin_email: master.admin_email,
      subscription_plan: master.subscription_plan,
      status: master.status,
      balance: master.balance,
      balance_limit: master.balance_limit,
      commission_rate: master.commission_rate,
    });
    if (master.logo) setLogoPreview(master.logo);
    setIsDialogOpen(true);
  };

  const handleDelete = (master: Master) => {
    console.log("Supprimer:", master);
    // TODO: Implement delete logic
  };

  const resetForm = () => {
    setEditingMaster(null);
    setFormData({
      name: "",
      code: "",
      company_name: "",
      country: "Côte d'Ivoire",
      city: "",
      address: "",
      phone: "",
      email: "",
      admin_email: "",
      subscription_plan: "starter",
      status: "active",
      balance: 0,
      balance_limit: 0,
      commission_rate: 0,
    });
    setLogoPreview("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setIsDialogOpen(false);
    resetForm();
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-700 border-green-500/20";
      case "inactive":
        return "bg-red-500/10 text-red-700 border-red-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "suspended":
        return "bg-orange-500/10 text-orange-700 border-orange-500/20";
      default:
        return "";
    }
  };

  return (
    <DashboardLayout breadcrumbTitle="Gestion des Masters">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Masters
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalMasters}</div>
              <p className="text-xs text-muted-foreground">
                Structures enregistrées
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Masters Actifs
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeMasters}</div>
              <p className="text-xs text-muted-foreground">
                {((activeMasters / totalMasters) * 100).toFixed(0)}% du total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Revenus Totaux
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalRevenue / 1000000).toFixed(1)}M FCFA
              </div>
              <p className="text-xs text-muted-foreground">Générés ce mois</p>
            </CardContent>
          </Card>
        </div>

        {/* Filtres et Actions */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un master..."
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
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="inactive">Inactif</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="suspended">Suspendu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
              <Button size="lg" onClick={() => setIsDialogOpen(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Créer un Master
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Entreprise</TableHead>
                  <TableHead>Localisation</TableHead>
                  <TableHead>Agencies</TableHead>
                  <TableHead>Utilisateurs</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMasters.map((master) => (
                  <TableRow key={master.id}>
                    <TableCell className="font-mono text-sm">
                      {master.code}
                    </TableCell>
                    <TableCell className="font-medium">{master.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {master.company_name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Globe className="h-3 w-3" />
                        {master.city}, {master.country}
                      </div>
                    </TableCell>
                    <TableCell>{master.totalAgencies}</TableCell>
                    <TableCell>{master.totalUsers}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {master.subscription_plan}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(master.status)}
                      >
                        {master.status === "active"
                          ? "Actif"
                          : master.status === "inactive"
                          ? "Inactif"
                          : master.status === "pending"
                          ? "En attente"
                          : "Suspendu"}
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
                          onClick={() => handleEdit(master)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(master)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredMasters.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun master trouvé
              </div>
            )}
          </CardContent>
        </Card>

        {/* Dialog de création/édition */}
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) resetForm();
          }}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <Crown className="w-6 h-6" />
                {editingMaster
                  ? "Modifier le Master"
                  : "Créer un Nouveau Master"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              {/* Logo */}
              <div>
                <Label>Logo du Master</Label>
                <div className="mt-2 flex items-center gap-4">
                  {logoPreview ? (
                    <div className="w-24 h-24 border-2 rounded-lg overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={logoPreview}
                        alt="Logo"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 border-2 border-dashed rounded-lg flex items-center justify-center bg-muted">
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    <Label htmlFor="logo-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-muted transition-colors">
                        <Upload className="w-4 h-4" />
                        <span className="text-sm">Choisir une image</span>
                      </div>
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG ou SVG (max 5MB)
                    </p>
                  </div>
                </div>
              </div>

              {/* Informations principales */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nom du Master *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Réseau ABC..."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="code">Code Master *</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        code: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="MST-001"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="company_name">Nom de l'Entreprise *</Label>
                <Input
                  id="company_name"
                  value={formData.company_name}
                  onChange={(e) =>
                    setFormData({ ...formData, company_name: e.target.value })
                  }
                  placeholder="ABC Corp..."
                  required
                />
              </div>

              {/* Contact Admin */}
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Administrateur Principal
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="admin_email">Email Admin *</Label>
                    <Input
                      id="admin_email"
                      type="email"
                      value={formData.admin_email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          admin_email: e.target.value,
                        })
                      }
                      placeholder="admin@master.com"
                      required
                      disabled={!!editingMaster}
                    />
                    {editingMaster && (
                      <p className="text-xs text-muted-foreground mt-1">
                        L'email ne peut pas être modifié
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+225..."
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email de Contact</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="contact@master.com"
                  />
                </div>
                <div>
                  <Label htmlFor="subscription_plan">Plan d'Abonnement</Label>
                  <Select
                    value={formData.subscription_plan}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, subscription_plan: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="starter">Starter</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Statut */}
              <div>
                <Label htmlFor="status">Statut</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value: any) =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="inactive">Inactif</SelectItem>
                    <SelectItem value="pending">En attente</SelectItem>
                    <SelectItem value="suspended">Suspendu</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Localisation */}
              <div>
                <Label htmlFor="address">Adresse</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="123 Rue du Commerce..."
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">Ville *</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Abidjan"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="country">Pays</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    placeholder="Côte d'Ivoire"
                  />
                </div>
              </div>

              {/* Finances */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="balance">Solde Initial (XOF)</Label>
                  <Input
                    id="balance"
                    type="number"
                    value={formData.balance}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        balance: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="balance_limit">Plafond (XOF)</Label>
                  <Input
                    id="balance_limit"
                    type="number"
                    value={formData.balance_limit}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        balance_limit: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="commission_rate">Taux Commission (%)</Label>
                  <Input
                    id="commission_rate"
                    type="number"
                    step="0.01"
                    value={formData.commission_rate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        commission_rate: parseFloat(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">
                  {editingMaster ? "Mettre à jour" : "Créer le Master"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
