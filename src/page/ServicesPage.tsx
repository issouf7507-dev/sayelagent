import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
  ShoppingBag,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Settings,
  CheckCircle,
  TrendingUp,
  Filter,
  ImageIcon,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  type: "mobile_money" | "wallet" | "bank" | "cash";
  provider: string;
  is_active: boolean;
  icon: string;
  color: string;
  total_operations: number;
  revenue: number;
  status: "active" | "inactive" | "suspended";
}

export function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "mobile_money",
    provider: "",
    is_active: true,
    icon: "",
    color: "#3B82F6",
  });

  const [iconPreview, setIconPreview] = useState<string>("");

  // Données mockées
  const services: Service[] = [
    {
      id: "1",
      name: "Orange Money",
      type: "mobile_money",
      provider: "Orange",
      is_active: true,
      icon: "https://via.placeholder.com/40",
      color: "#FF6600",
      total_operations: 45000,
      revenue: 5500000,
      status: "active",
    },
    {
      id: "2",
      name: "MTN Mobile Money",
      type: "mobile_money",
      provider: "MTN",
      is_active: true,
      icon: "https://via.placeholder.com/40",
      color: "#FFCC00",
      total_operations: 38000,
      revenue: 3800000,
      status: "active",
    },
    {
      id: "3",
      name: "Virement Bancaire",
      type: "bank",
      provider: "Banque Centrale",
      is_active: true,
      icon: "https://via.placeholder.com/40",
      color: "#1F2937",
      total_operations: 12500,
      revenue: 1250000,
      status: "active",
    },
    {
      id: "4",
      name: "Especes",
      type: "cash",
      provider: "Cash",
      is_active: true,
      icon: "https://via.placeholder.com/40",
      color: "#10B981",
      total_operations: 8000,
      revenue: 800000,
      status: "active",
    },
    {
      id: "5",
      name: "Wave",
      type: "wallet",
      provider: "Wave",
      is_active: false,
      icon: "https://via.placeholder.com/40",
      color: "#8B5CF6",
      total_operations: 0,
      revenue: 0,
      status: "inactive",
    },
    {
      id: "6",
      name: "Moov Money",
      type: "mobile_money",
      provider: "Moov",
      is_active: true,
      icon: "https://via.placeholder.com/40",
      color: "#EF4444",
      total_operations: 12000,
      revenue: 1200000,
      status: "active",
    },
  ];

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.type.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = typeFilter === "all" || service.type === typeFilter;

    const matchesStatus =
      statusFilter === "all" || service.status === statusFilter;

    return matchesSearch && matchesType && matchesStatus;
  });

  const totalServices = services.length;
  const activeServices = services.filter((s) => s.is_active).length;
  const totalOperations = services.reduce(
    (sum, s) => sum + s.total_operations,
    0
  );
  const totalRevenue = services.reduce((sum, s) => sum + s.revenue, 0);

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      name: service.name,
      type: service.type,
      provider: service.provider,
      is_active: service.is_active,
      icon: service.icon,
      color: service.color,
    });
    setIconPreview(service.icon);
    setShowDialog(true);
  };

  const handleDelete = (service: Service) => {
    console.log("Supprimer service:", service);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      type: "mobile_money",
      provider: "",
      is_active: true,
      icon: "",
      color: "#3B82F6",
    });
    setIconPreview("");
    setEditingService(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setShowDialog(false);
    resetForm();
  };

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIconPreview(reader.result as string);
        setFormData({ ...formData, icon: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const getTypeBadge = (type: string) => {
    const badges = {
      mobile_money: "bg-blue-500/10 text-blue-700 border-blue-500/20",
      wallet: "bg-purple-500/10 text-purple-700 border-purple-500/20",
      bank: "bg-gray-500/10 text-gray-700 border-gray-500/20",
      cash: "bg-green-500/10 text-green-700 border-green-500/20",
    };
    return badges[type as keyof typeof badges] || "";
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      mobile_money: "Mobile Money",
      wallet: "Portefeuille",
      bank: "Bancaire",
      cash: "Espèces",
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-500/10 text-green-700 border-green-500/20",
      inactive: "bg-red-500/10 text-red-700 border-red-500/20",
      suspended: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    };
    return colors[status as keyof typeof colors] || "";
  };

  return (
    <DashboardLayout breadcrumbTitle="Services">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Services
              </CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalServices}</div>
              <p className="text-xs text-muted-foreground">
                {activeServices} actifs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Services Actifs
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeServices}</div>
              <p className="text-xs text-muted-foreground">
                {((activeServices / totalServices) * 100).toFixed(0)}% du total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Opérations Total
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalOperations / 1000).toFixed(0)}K
              </div>
              <p className="text-xs text-muted-foreground">Ce mois</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenus</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalRevenue / 1000000).toFixed(1)}M XOF
              </div>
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
                    placeholder="Rechercher un service..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="mobile_money">Mobile Money</SelectItem>
                      <SelectItem value="wallet">Portefeuille</SelectItem>
                      <SelectItem value="bank">Bancaire</SelectItem>
                      <SelectItem value="cash">Espèces</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="inactive">Inactif</SelectItem>
                      <SelectItem value="suspended">Suspendu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button size="lg" onClick={() => setShowDialog(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Ajouter un Service
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Fournisseur</TableHead>
                  <TableHead>Opérations</TableHead>
                  <TableHead>Revenus</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: service.color + "20" }}
                        >
                          <img
                            src={service.icon}
                            alt={service.name}
                            className="w-8 h-8 rounded"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = "none";
                            }}
                          />
                        </div>
                        <div className="font-medium">{service.name}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getTypeBadge(service.type)}
                      >
                        {getTypeLabel(service.type)}
                      </Badge>
                    </TableCell>
                    <TableCell>{service.provider}</TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        {service.total_operations.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        {(service.revenue / 1000).toFixed(0)}K XOF
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(service.status)}
                      >
                        {service.status === "active"
                          ? "Actif"
                          : service.status === "inactive"
                          ? "Inactif"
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
                          onClick={() => handleEdit(service)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(service)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredServices.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun service trouvé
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
                {editingService
                  ? "Modifier le Service"
                  : "Créer un Nouveau Service"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Icône */}
              <div>
                <Label>Icône du Service</Label>
                <div className="mt-2 flex items-center gap-4">
                  {iconPreview ? (
                    <div
                      className="w-20 h-20 border-2 rounded-lg overflow-hidden bg-white flex items-center justify-center"
                      style={{
                        backgroundColor: formData.color + "20",
                      }}
                    >
                      <img
                        src={iconPreview}
                        alt="Icon"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className="w-20 h-20 border-2 border-dashed rounded-lg flex items-center justify-center"
                      style={{
                        backgroundColor: formData.color + "20",
                      }}
                    >
                      <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleIconUpload}
                      className="hidden"
                      id="icon-upload"
                    />
                    <Label htmlFor="icon-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-muted transition-colors">
                        <Plus className="w-4 h-4" />
                        <span className="text-sm">Choisir une icône</span>
                      </div>
                    </Label>
                    <p className="text-xs text-muted-foreground mt-1">
                      PNG, JPG ou SVG (max 5MB)
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nom du Service *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Orange Money"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="type">Type de Service *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mobile_money">Mobile Money</SelectItem>
                      <SelectItem value="wallet">Portefeuille</SelectItem>
                      <SelectItem value="bank">Bancaire</SelectItem>
                      <SelectItem value="cash">Espèces</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="provider">Fournisseur *</Label>
                  <Input
                    id="provider"
                    value={formData.provider}
                    onChange={(e) =>
                      setFormData({ ...formData, provider: e.target.value })
                    }
                    placeholder="Orange, MTN..."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="color">Couleur</Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={formData.color}
                      onChange={(e) =>
                        setFormData({ ...formData, color: e.target.value })
                      }
                      className="w-12 h-10 rounded cursor-pointer"
                    />
                    <Input
                      value={formData.color}
                      onChange={(e) =>
                        setFormData({ ...formData, color: e.target.value })
                      }
                      placeholder="#3B82F6"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <Label htmlFor="is_active" className="font-semibold">
                    Service Actif
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Activer ou désactiver ce service
                  </p>
                </div>
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, is_active: checked })
                  }
                />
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
                  {editingService ? "Mettre à jour" : "Créer le Service"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
