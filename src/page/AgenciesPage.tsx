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
  Building2,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Users,
  Wallet,
  TrendingUp,
  Filter,
  Mail,
  Phone,
  MapPin,
  Store,
} from "lucide-react";

interface Service {
  id: string;
  name: string;
}

interface Agency {
  id: string;
  name: string;
  code: string;
  manager_email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  balance: number;
  balance_limit: number;
  commission_rate: number;
  logo?: string;
  services_enabled: string[];
  total_users: number;
  total_transactions: number;
  status: "active" | "inactive" | "suspended";
  created_at: string;
}

export function AgenciesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingAgency, setEditingAgency] = useState<Agency | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    manager_email: "",
    phone: "",
    address: "",
    city: "",
    country: "Côte d'Ivoire",
    balance: 0,
    balance_limit: 100000000,
    commission_rate: 0,
    logo: "",
    services_enabled: [] as string[],
  });

  const [logoPreview, setLogoPreview] = useState<string>("");

  const availableServices: Service[] = [
    { id: "transfer", name: "Transferts" },
    { id: "payment", name: "Paiements" },
    { id: "withdrawal", name: "Retraits" },
    { id: "deposit", name: "Dépôts" },
    { id: "airtime", name: "Crédit Téléphone" },
    { id: "data", name: "Données Internet" },
  ];

  // Données mockées
  const agencies: Agency[] = [
    {
      id: "1",
      name: "Agence Cocody",
      code: "AG-COC-001",
      manager_email: "manager.cocody@orange.ci",
      phone: "+225 27 22 40 0000",
      address: "Cocody, Boulevard Lagunaire",
      city: "Abidjan",
      country: "Côte d'Ivoire",
      balance: 25000000,
      balance_limit: 100000000,
      commission_rate: 2.5,
      logo: "https://via.placeholder.com/40",
      services_enabled: ["transfer", "payment", "withdrawal", "deposit"],
      total_users: 25,
      total_transactions: 12500,
      status: "active",
      created_at: "2023-01-15",
    },
    {
      id: "2",
      name: "Agence Yopougon",
      code: "AG-YOP-002",
      manager_email: "manager.yopougon@orange.ci",
      phone: "+225 27 22 41 0000",
      address: "Yopougon, Boulevard Principal",
      city: "Abidjan",
      country: "Côte d'Ivoire",
      balance: 18000000,
      balance_limit: 50000000,
      commission_rate: 3.0,
      services_enabled: ["transfer", "payment", "withdrawal", "airtime"],
      total_users: 18,
      total_transactions: 8900,
      status: "active",
      created_at: "2023-02-20",
    },
    {
      id: "3",
      name: "Agence Dakar",
      code: "AG-DAK-003",
      manager_email: "manager.dakar@mtn.sn",
      phone: "+221 33 849 0000",
      address: "Dakar, Plateau",
      city: "Dakar",
      country: "Sénégal",
      balance: 32000000,
      balance_limit: 150000000,
      commission_rate: 2.8,
      logo: "https://via.placeholder.com/40",
      services_enabled: ["transfer", "payment", "deposit", "airtime", "data"],
      total_users: 32,
      total_transactions: 15200,
      status: "active",
      created_at: "2023-03-15",
    },
    {
      id: "4",
      name: "Agence Ouagadougou",
      code: "AG-OUA-004",
      manager_email: "manager.ouaga@airtel.bf",
      phone: "+226 25 30 00 00",
      address: "Ouaga, Centre-ville",
      city: "Ouagadougou",
      country: "Burkina Faso",
      balance: 15000000,
      balance_limit: 80000000,
      commission_rate: 2.5,
      services_enabled: ["transfer", "payment", "withdrawal"],
      total_users: 15,
      total_transactions: 6800,
      status: "active",
      created_at: "2023-04-10",
    },
    {
      id: "5",
      name: "Agence Lomé",
      code: "AG-LOM-005",
      manager_email: "manager.lome@moov.tg",
      phone: "+228 22 21 00 00",
      address: "Lomé, Tokoin",
      city: "Lomé",
      country: "Togo",
      balance: 0,
      balance_limit: 30000000,
      commission_rate: 3.5,
      services_enabled: ["transfer", "payment"],
      total_users: 0,
      total_transactions: 0,
      status: "inactive",
      created_at: "2024-01-01",
    },
  ];

  const countries = Array.from(new Set(agencies.map((a) => a.country)));

  const filteredAgencies = agencies.filter((agency) => {
    const matchesSearch =
      agency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.manager_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      agency.phone.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || agency.status === statusFilter;

    const matchesCountry =
      countryFilter === "all" || agency.country === countryFilter;

    return matchesSearch && matchesStatus && matchesCountry;
  });

  const totalAgencies = agencies.length;
  const activeAgencies = agencies.filter((a) => a.status === "active").length;
  const totalBalance = agencies.reduce((sum, a) => sum + a.balance, 0);

  const handleEdit = (agency: Agency) => {
    setEditingAgency(agency);
    setFormData({
      name: agency.name,
      code: agency.code,
      manager_email: agency.manager_email,
      phone: agency.phone,
      address: agency.address,
      city: agency.city,
      country: agency.country,
      balance: agency.balance,
      balance_limit: agency.balance_limit,
      commission_rate: agency.commission_rate,
      logo: agency.logo || "",
      services_enabled: agency.services_enabled,
    });
    if (agency.logo) setLogoPreview(agency.logo);
    setShowDialog(true);
  };

  const handleDelete = (agency: Agency) => {
    console.log("Supprimer agence:", agency);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      code: "",
      manager_email: "",
      phone: "",
      address: "",
      city: "",
      country: "Côte d'Ivoire",
      balance: 0,
      balance_limit: 100000000,
      commission_rate: 0,
      logo: "",
      services_enabled: [],
    });
    setLogoPreview("");
    setEditingAgency(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setShowDialog(false);
    resetForm();
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
        setFormData({ ...formData, logo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleService = (serviceId: string) => {
    if (formData.services_enabled.includes(serviceId)) {
      setFormData({
        ...formData,
        services_enabled: formData.services_enabled.filter(
          (id) => id !== serviceId
        ),
      });
    } else {
      setFormData({
        ...formData,
        services_enabled: [...formData.services_enabled, serviceId],
      });
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: "bg-green-500/10 text-green-700 border-green-500/20",
      inactive: "bg-red-500/10 text-red-700 border-red-500/20",
      suspended: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    };
    return colors[status as keyof typeof colors] || "";
  };

  const getServiceBadge = (serviceId: string) => {
    const service = availableServices.find((s) => s.id === serviceId);
    return service?.name || serviceId;
  };

  return (
    <DashboardLayout breadcrumbTitle="Gestion des Agences">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Agences
              </CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalAgencies}</div>
              <p className="text-xs text-muted-foreground">
                {activeAgencies} actives
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Agences Actives
              </CardTitle>
              <Store className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeAgencies}</div>
              <p className="text-xs text-muted-foreground">
                {((activeAgencies / totalAgencies) * 100).toFixed(0)}% du total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Solde Total</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {(totalBalance / 1000000).toFixed(1)}M XOF
              </div>
              <p className="text-xs text-muted-foreground">
                Toutes les agences
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Transactions
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {agencies
                  .reduce((sum, a) => sum + a.total_transactions, 0)
                  .toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">Total ce mois</p>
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
                    placeholder="Rechercher une agence..."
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
                      <SelectItem value="suspended">Suspendu</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={countryFilter}
                    onValueChange={setCountryFilter}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Pays" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les pays</SelectItem>
                      {countries.map((country) => (
                        <SelectItem key={country} value={country}>
                          {country}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button size="lg" onClick={() => setShowDialog(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Créer une Agence
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Agence</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Localisation</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Utilisateurs</TableHead>
                  <TableHead>Solde</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAgencies.map((agency) => (
                  <TableRow key={agency.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {agency.logo && (
                          <img
                            src={agency.logo}
                            alt={agency.name}
                            className="w-8 h-8 rounded"
                          />
                        )}
                        <div>
                          <div className="font-medium">{agency.name}</div>
                          <div className="text-xs text-muted-foreground font-mono">
                            {agency.code}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {agency.manager_email}
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          {agency.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          {agency.city}, {agency.country}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {agency.services_enabled.slice(0, 2).map((service) => (
                          <Badge
                            key={service}
                            variant="outline"
                            className="text-xs"
                          >
                            {getServiceBadge(service)}
                          </Badge>
                        ))}
                        {agency.services_enabled.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{agency.services_enabled.length - 2}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        {agency.total_users}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-semibold">
                        {(agency.balance / 1000000).toFixed(1)}M XOF
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Plafond: {(agency.balance_limit / 1000000).toFixed(0)}M
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(agency.status)}
                      >
                        {agency.status === "active"
                          ? "Actif"
                          : agency.status === "inactive"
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
                          onClick={() => handleEdit(agency)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(agency)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredAgencies.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucune agence trouvée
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
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingAgency ? "Modifier l'Agence" : "Créer une Agence"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Logo */}
              <div>
                <Label>Logo de l'Agence</Label>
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
                      <Store className="w-8 h-8 text-muted-foreground" />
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
                        <Plus className="w-4 h-4" />
                        <span className="text-sm">Choisir une image</span>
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
                  <Label htmlFor="name">Nom de l'Agence *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Agence Cocody"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="code">Code Agence *</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        code: e.target.value.toUpperCase(),
                      })
                    }
                    placeholder="AG-COC-001"
                    required
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="bg-muted p-4 rounded-lg">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Informations de Contact
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="manager_email">Email Manager *</Label>
                    <Input
                      id="manager_email"
                      type="email"
                      value={formData.manager_email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          manager_email: e.target.value,
                        })
                      }
                      placeholder="manager@agency.com"
                      required
                    />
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

              {/* Localisation */}
              <div>
                <Label htmlFor="address">Adresse</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Cocody, Boulevard Lagunaire..."
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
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
                  <Label htmlFor="country">Pays *</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) =>
                      setFormData({ ...formData, country: e.target.value })
                    }
                    placeholder="Côte d'Ivoire"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="commission_rate">Taux Commission (%)</Label>
                  <Input
                    id="commission_rate"
                    type="number"
                    step="0.1"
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

              {/* Finances */}
              <div className="grid grid-cols-2 gap-4">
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
              </div>

              {/* Services */}
              <div className="border-t pt-4">
                <Label className="text-lg mb-3 block">Services Activés</Label>
                <div className="grid grid-cols-3 gap-3">
                  {availableServices.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted cursor-pointer"
                      onClick={() => toggleService(service.id)}
                    >
                      <input
                        type="checkbox"
                        checked={formData.services_enabled.includes(service.id)}
                        onChange={() => toggleService(service.id)}
                        className="rounded border-gray-300"
                      />
                      <Label className="cursor-pointer">{service.name}</Label>
                    </div>
                  ))}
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
                  {editingAgency ? "Mettre à jour" : "Créer l'Agence"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
