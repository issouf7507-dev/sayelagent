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
  Users,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  UserCheck,
  UserX,
  Building2,
  Filter,
  Phone,
  Wallet,
  MapPin,
} from "lucide-react";

interface User {
  id: string;
  phone: string;
  name: string;
  master_id: string;
  master_name: string;
  agency_id: string;
  agency_name: string;
  user_type: "cashier" | "agent" | "supervisor" | "admin";
  balance: number;
  balance_limit: number;
  location: string;
  point_of_sale: string;
  status: "active" | "inactive" | "suspended";
  last_login?: string;
  created_at: string;
}

export function UsersManagementPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [masterFilter, setMasterFilter] = useState<string>("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [formData, setFormData] = useState({
    phone: "",
    name: "",
    master_id: "",
    agency_id: "",
    user_type: "cashier",
    balance: 0,
    balance_limit: 10000000,
    location: "",
    point_of_sale: "",
  });

  // Données mockées
  const users: User[] = [
    {
      id: "1",
      phone: "+225 07 00 00 0000",
      name: "Jean Kouassi",
      master_id: "1",
      master_name: "Orange Money",
      agency_id: "1",
      agency_name: "Agence Cocody",
      user_type: "cashier",
      balance: 2500000,
      balance_limit: 10000000,
      location: "Cocody, Abidjan",
      point_of_sale: "POS-001",
      status: "active",
      last_login: "2024-01-15 14:30",
      created_at: "2023-01-15",
    },
    {
      id: "2",
      phone: "+225 07 11 11 1111",
      name: "Marie Kouadio",
      master_id: "1",
      master_name: "Orange Money",
      agency_id: "2",
      agency_name: "Agence Yopougon",
      user_type: "cashier",
      balance: 1800000,
      balance_limit: 5000000,
      location: "Yopougon, Abidjan",
      point_of_sale: "POS-002",
      status: "active",
      last_login: "2024-01-15 10:15",
      created_at: "2023-02-20",
    },
    {
      id: "3",
      phone: "+221 77 00 00 0000",
      name: "Amadou Diallo",
      master_id: "2",
      master_name: "MTN Mobile Money",
      agency_id: "5",
      agency_name: "Agence Dakar",
      user_type: "agent",
      balance: 5000000,
      balance_limit: 20000000,
      location: "Dakar, Sénégal",
      point_of_sale: "POS-003",
      status: "active",
      last_login: "2024-01-14 16:45",
      created_at: "2023-03-10",
    },
    {
      id: "4",
      phone: "+225 05 22 22 2222",
      name: "Kouassi Yao",
      master_id: "1",
      master_name: "Orange Money",
      agency_id: "1",
      agency_name: "Agence Cocody",
      user_type: "supervisor",
      balance: 0,
      balance_limit: 0,
      location: "Cocody, Abidjan",
      point_of_sale: "",
      status: "active",
      last_login: "2024-01-15 09:00",
      created_at: "2023-01-01",
    },
    {
      id: "5",
      phone: "+226 70 00 00 00",
      name: "Binta Traore",
      master_id: "3",
      master_name: "Airtel Money",
      agency_id: "8",
      agency_name: "Agence Ouagadougou",
      user_type: "cashier",
      balance: 3200000,
      balance_limit: 8000000,
      location: "Ouaga, Burkina Faso",
      point_of_sale: "POS-005",
      status: "inactive",
      last_login: "2024-01-10 11:20",
      created_at: "2023-05-15",
    },
  ];

  const masters = Array.from(
    new Set(users.map((u) => ({ id: u.master_id, name: u.master_name })))
  );
  const agencies = Array.from(
    new Set(users.map((u) => ({ id: u.agency_id, name: u.agency_name })))
  );

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.master_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.agency_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType =
      userTypeFilter === "all" || user.user_type === userTypeFilter;

    const matchesStatus =
      statusFilter === "all" || user.status === statusFilter;

    const matchesMaster =
      masterFilter === "all" || user.master_id === masterFilter;

    return matchesSearch && matchesType && matchesStatus && matchesMaster;
  });

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === "active").length;
  const totalBalance = users.reduce((sum, u) => sum + u.balance, 0);

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({
      phone: user.phone,
      name: user.name,
      master_id: user.master_id,
      agency_id: user.agency_id,
      user_type: user.user_type,
      balance: user.balance,
      balance_limit: user.balance_limit,
      location: user.location,
      point_of_sale: user.point_of_sale || "",
    });
    setShowDialog(true);
  };

  const handleDelete = (user: User) => {
    console.log("Supprimer:", user);
  };

  const handleToggleStatus = (user: User) => {
    console.log("Changer statut:", user);
  };

  const resetForm = () => {
    setFormData({
      phone: "",
      name: "",
      master_id: "",
      agency_id: "",
      user_type: "cashier",
      balance: 0,
      balance_limit: 10000000,
      location: "",
      point_of_sale: "",
    });
    setEditingUser(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit form:", formData);
    setShowDialog(false);
    resetForm();
  };

  const getUserTypeBadge = (type: string) => {
    const types = {
      cashier: "bg-blue-500/10 text-blue-700 border-blue-500/20",
      agent: "bg-green-500/10 text-green-700 border-green-500/20",
      supervisor: "bg-purple-500/10 text-purple-700 border-purple-500/20",
      admin: "bg-orange-500/10 text-orange-700 border-orange-500/20",
    };
    return types[type as keyof typeof types] || "";
  };

  const getUserTypeLabel = (type: string) => {
    const labels = {
      cashier: "Caissier",
      agent: "Agent",
      supervisor: "Superviseur",
      admin: "Administrateur",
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
    <DashboardLayout breadcrumbTitle="Gestion des Utilisateurs">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Utilisateurs
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {activeUsers} actifs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Utilisateurs Actifs
              </CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeUsers}</div>
              <p className="text-xs text-muted-foreground">
                {((activeUsers / totalUsers) * 100).toFixed(0)}% du total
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
                Tous les utilisateurs
              </p>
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
                    placeholder="Rechercher un utilisateur..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select
                    value={userTypeFilter}
                    onValueChange={setUserTypeFilter}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="cashier">Caissier</SelectItem>
                      <SelectItem value="agent">Agent</SelectItem>
                      <SelectItem value="supervisor">Superviseur</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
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
                  <Select value={masterFilter} onValueChange={setMasterFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Master" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les Masters</SelectItem>
                      {masters.map((master) => (
                        <SelectItem key={master.id} value={master.id}>
                          {master.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button size="lg" onClick={() => setShowDialog(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Créer un Utilisateur
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Master/Agence</TableHead>
                  <TableHead>Localisation</TableHead>
                  <TableHead>Solde</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Phone className="h-3 w-3" />
                          {user.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getUserTypeBadge(user.user_type)}
                      >
                        {getUserTypeLabel(user.user_type)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="flex items-center gap-1 text-sm">
                          <Building2 className="h-3 w-3 text-muted-foreground" />
                          {user.master_name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {user.agency_name}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        {user.location}
                      </div>
                      {user.point_of_sale && (
                        <div className="text-xs text-muted-foreground">
                          {user.point_of_sale}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-semibold">
                        {(user.balance / 1000).toFixed(0)}K XOF
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Limite: {(user.balance_limit / 1000000).toFixed(1)}M
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(user.status)}
                      >
                        {user.status === "active"
                          ? "Actif"
                          : user.status === "inactive"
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
                          onClick={() => handleEdit(user)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleStatus(user)}
                          className={
                            user.status === "active"
                              ? "text-orange-600"
                              : "text-green-600"
                          }
                        >
                          {user.status === "active" ? (
                            <UserX className="h-4 w-4" />
                          ) : (
                            <UserCheck className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(user)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun utilisateur trouvé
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
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingUser
                  ? "Modifier l'Utilisateur"
                  : "Créer un Utilisateur"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nom Complet *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Jean Kouassi"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+225 07 00 00 0000"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="user_type">Type d'Utilisateur *</Label>
                  <Select
                    value={formData.user_type}
                    onValueChange={(value: any) =>
                      setFormData({ ...formData, user_type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cashier">Caissier</SelectItem>
                      <SelectItem value="agent">Agent</SelectItem>
                      <SelectItem value="supervisor">Superviseur</SelectItem>
                      <SelectItem value="admin">Administrateur</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="master_id">Master *</Label>
                  <Select
                    value={formData.master_id}
                    onValueChange={(value) =>
                      setFormData({ ...formData, master_id: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner un Master" />
                    </SelectTrigger>
                    <SelectContent>
                      {masters.map((master) => (
                        <SelectItem key={master.id} value={master.id}>
                          {master.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="agency_id">Agence *</Label>
                  <Select
                    value={formData.agency_id}
                    onValueChange={(value) =>
                      setFormData({ ...formData, agency_id: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner une Agence" />
                    </SelectTrigger>
                    <SelectContent>
                      {agencies.map((agency) => (
                        <SelectItem key={agency.id} value={agency.id}>
                          {agency.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="location">Localisation</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    placeholder="Cocody, Abidjan"
                  />
                </div>
                <div>
                  <Label htmlFor="point_of_sale">Point de Vente</Label>
                  <Input
                    id="point_of_sale"
                    value={formData.point_of_sale}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        point_of_sale: e.target.value,
                      })
                    }
                    placeholder="POS-001"
                  />
                </div>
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

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDialog(false)}
                >
                  Annuler
                </Button>
                <Button type="submit">
                  {editingUser ? "Mettre à jour" : "Créer l'Utilisateur"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
