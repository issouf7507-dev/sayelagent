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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Globe,
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Coins,
  TrendingUp,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

interface Operator {
  code: string;
  name: string;
  logo?: string;
}

interface Currency {
  code: string;
  name: string;
  symbol: string;
  exchange_rate_to_base: number;
  decimal_places: number;
  is_active: boolean;
}

interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  phone_prefix: string;
  default_currency: string;
  timezone?: string;
  is_active: boolean;
  region: string;
  operators: Operator[];
}

export function CountriesCurrenciesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [regionFilter, setRegionFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showCountryDialog, setShowCountryDialog] = useState(false);
  const [showCurrencyDialog, setShowCurrencyDialog] = useState(false);
  const [editingCountry, setEditingCountry] = useState<Country | null>(null);
  const [editingCurrency, setEditingCurrency] = useState<Currency | null>(null);

  // Available currencies (for country form dropdown)
  const availableCurrencies = [
    { code: "XOF", name: "Franc CFA" },
    { code: "GNF", name: "Franc Guinéen" },
    { code: "USD", name: "US Dollar" },
    { code: "EUR", name: "Euro" },
  ];

  // Données mockées des devises
  const currenciesList: Currency[] = [
    {
      code: "XOF",
      name: "Franc CFA",
      symbol: "FCFA",
      exchange_rate_to_base: 1,
      decimal_places: 0,
      is_active: true,
    },
    {
      code: "GNF",
      name: "Franc Guinéen",
      symbol: "GNF",
      exchange_rate_to_base: 0.0015,
      decimal_places: 0,
      is_active: true,
    },
    {
      code: "USD",
      name: "US Dollar",
      symbol: "$",
      exchange_rate_to_base: 0.0017,
      decimal_places: 2,
      is_active: true,
    },
    {
      code: "EUR",
      name: "Euro",
      symbol: "€",
      exchange_rate_to_base: 0.0015,
      decimal_places: 2,
      is_active: true,
    },
    {
      code: "NGN",
      name: "Naira Nigérien",
      symbol: "₦",
      exchange_rate_to_base: 0.0027,
      decimal_places: 2,
      is_active: false,
    },
  ];

  const [currencySearchTerm, setCurrencySearchTerm] = useState("");
  const [currencyStatusFilter, setCurrencyStatusFilter] =
    useState<string>("all");

  const [countryForm, setCountryForm] = useState({
    name: "",
    code: "",
    flag: "",
    phone_prefix: "",
    default_currency: "XOF",
    timezone: "",
    is_active: true,
    operators: [] as Operator[],
  });

  const [currencyForm, setCurrencyForm] = useState({
    name: "",
    code: "",
    symbol: "",
    exchange_rate_to_base: 1,
    decimal_places: 0,
    is_active: true,
  });

  const [operatorInput, setOperatorInput] = useState({
    code: "",
    name: "",
    logo: "",
  });

  // Données mockées
  const countries: Country[] = [
    {
      id: "1",
      name: "Côte d'Ivoire",
      code: "CI",
      flag: "🇨🇮",
      phone_prefix: "+225",
      default_currency: "XOF",
      timezone: "Africa/Abidjan",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "orange-ci",
          name: "Orange CI",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "mtn-ci",
          name: "MTN CI",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "2",
      name: "Sénégal",
      code: "SN",
      flag: "🇸🇳",
      phone_prefix: "+221",
      default_currency: "XOF",
      timezone: "Africa/Dakar",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "orange-sn",
          name: "Orange Sénégal",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "tigo-sn",
          name: "Tigo Sénégal",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "3",
      name: "Burkina Faso",
      code: "BF",
      flag: "🇧🇫",
      phone_prefix: "+226",
      default_currency: "XOF",
      timezone: "Africa/Ouagadougou",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "orange-bf",
          name: "Orange Burkina",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "4",
      name: "Mali",
      code: "ML",
      flag: "🇲🇱",
      phone_prefix: "+223",
      default_currency: "XOF",
      timezone: "Africa/Bamako",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "orange-ml",
          name: "Orange Mali",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "malitel",
          name: "Malitel",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "5",
      name: "Niger",
      code: "NE",
      flag: "🇳🇪",
      phone_prefix: "+227",
      default_currency: "XOF",
      timezone: "Africa/Niamey",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "orange-ne",
          name: "Orange Niger",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "6",
      name: "Guinée",
      code: "GN",
      flag: "🇬🇳",
      phone_prefix: "+224",
      default_currency: "GNF",
      timezone: "Africa/Conakry",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "cellcom-guinee",
          name: "Cellcom Guinée",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "orange-guinee",
          name: "Orange Guinée",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "7",
      name: "Togo",
      code: "TG",
      flag: "🇹🇬",
      phone_prefix: "+228",
      default_currency: "XOF",
      timezone: "Africa/Lome",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "moov-tg",
          name: "Moov Togo",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "togocom",
          name: "Togocom",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
    {
      id: "8",
      name: "Bénin",
      code: "BJ",
      flag: "🇧🇯",
      phone_prefix: "+229",
      default_currency: "XOF",
      timezone: "Africa/Porto-Novo",
      region: "Afrique de l'Ouest",
      is_active: true,
      operators: [
        {
          code: "mbb-bj",
          name: "Moov Benin",
          logo: "https://via.placeholder.com/40",
        },
        {
          code: "mtn-bj",
          name: "MTN Benin",
          logo: "https://via.placeholder.com/40",
        },
      ],
    },
  ];

  const filteredCountries = countries.filter((country) => {
    const matchesSearch =
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.region.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRegion =
      regionFilter === "all" || country.region === regionFilter;

    const matchesStatus =
      statusFilter === "all" ||
      country.is_active === (statusFilter === "active");

    return matchesSearch && matchesRegion && matchesStatus;
  });

  const totalCountries = countries.length;
  const activeCountries = countries.filter((c) => c.is_active).length;
  const totalCurrencies = currenciesList.length;

  const filteredCurrencies = currenciesList.filter((currency) => {
    const matchesSearch =
      currency.code.toLowerCase().includes(currencySearchTerm.toLowerCase()) ||
      currency.name.toLowerCase().includes(currencySearchTerm.toLowerCase()) ||
      currency.symbol.toLowerCase().includes(currencySearchTerm.toLowerCase());

    const matchesStatus =
      currencyStatusFilter === "all" ||
      currency.is_active === (currencyStatusFilter === "active");

    return matchesSearch && matchesStatus;
  });

  // Form handlers
  const resetCountryForm = () => {
    setCountryForm({
      name: "",
      code: "",
      flag: "",
      phone_prefix: "",
      default_currency: "XOF",
      timezone: "",
      is_active: true,
      operators: [],
    });
    setOperatorInput({ code: "", name: "", logo: "" });
    setEditingCountry(null);
  };

  const resetCurrencyForm = () => {
    setCurrencyForm({
      name: "",
      code: "",
      symbol: "",
      exchange_rate_to_base: 1,
      decimal_places: 0,
      is_active: true,
    });
    setEditingCurrency(null);
  };

  const handleCountrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit country:", countryForm);
    setShowCountryDialog(false);
    resetCountryForm();
  };

  const handleCurrencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submit currency:", currencyForm);
    setShowCurrencyDialog(false);
    resetCurrencyForm();
  };

  const handleAddOperator = () => {
    if (operatorInput.code && operatorInput.name) {
      setCountryForm({
        ...countryForm,
        operators: [...countryForm.operators, { ...operatorInput }],
      });
      setOperatorInput({ code: "", name: "", logo: "" });
    }
  };

  const handleRemoveOperator = (index: number) => {
    setCountryForm({
      ...countryForm,
      operators: countryForm.operators.filter((_, i) => i !== index),
    });
  };

  const handleEdit = (country: Country) => {
    setEditingCountry(country);
    setCountryForm({
      name: country.name,
      code: country.code,
      flag: country.flag,
      phone_prefix: country.phone_prefix,
      default_currency: country.default_currency,
      timezone: country.timezone || "",
      is_active: country.is_active,
      operators: country.operators,
    });
    setShowCountryDialog(true);
  };

  const handleDelete = (country: Country) => {
    console.log("Supprimer:", country);
  };

  const handleToggleStatus = (country: Country) => {
    console.log("Changer statut:", country);
  };

  const handleEditCurrency = (currency: Currency) => {
    setEditingCurrency(currency);
    setCurrencyForm({
      name: currency.name,
      code: currency.code,
      symbol: currency.symbol,
      exchange_rate_to_base: currency.exchange_rate_to_base,
      decimal_places: currency.decimal_places,
      is_active: currency.is_active,
    });
    setShowCurrencyDialog(true);
  };

  const handleDeleteCurrency = (currency: Currency) => {
    console.log("Supprimer devise:", currency);
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive
      ? "bg-green-500/10 text-green-700 border-green-500/20"
      : "bg-red-500/10 text-red-700 border-red-500/20";
  };

  const regions = Array.from(new Set(countries.map((c) => c.region)));

  return (
    <DashboardLayout breadcrumbTitle="Pays & Devises">
      <div className="space-y-4">
        {/* Statistiques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pays</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCountries}</div>
              <p className="text-xs text-muted-foreground">
                {activeCountries} actifs
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Devises Uniques
              </CardTitle>
              <Coins className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCurrencies}</div>
              <p className="text-xs text-muted-foreground">Devises gérées</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Couverture</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {((activeCountries / totalCountries) * 100).toFixed(0)}%
              </div>
              <p className="text-xs text-muted-foreground">Taux d'activation</p>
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
                    placeholder="Rechercher un pays..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select value={regionFilter} onValueChange={setRegionFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Région" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les régions</SelectItem>
                      {regions.map((region) => (
                        <SelectItem key={region} value={region}>
                          {region}
                        </SelectItem>
                      ))}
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
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2">
                <Dialog
                  open={showCountryDialog}
                  onOpenChange={(open) => {
                    setShowCountryDialog(open);
                    if (!open) resetCountryForm();
                  }}
                >
                  <DialogTrigger asChild>
                    <Button className="">
                      <Plus className="w-5 h-5 mr-2" />
                      Nouveau Pays
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>
                        {editingCountry
                          ? "Modifier le Pays"
                          : "Ajouter un Pays"}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCountrySubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>Code ISO *</Label>
                          <Input
                            value={countryForm.code}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                code: e.target.value.toUpperCase(),
                              })
                            }
                            placeholder="CI, SN, ML..."
                            maxLength={2}
                            required
                          />
                        </div>
                        <div>
                          <Label>Nom du Pays *</Label>
                          <Input
                            value={countryForm.name}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="Côte d'Ivoire"
                            required
                          />
                        </div>
                        <div>
                          <Label>Emoji Drapeau</Label>
                          <Input
                            value={countryForm.flag}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                flag: e.target.value,
                              })
                            }
                            placeholder="🇨🇮"
                          />
                        </div>
                        <div>
                          <Label>Préfixe Téléphonique *</Label>
                          <Input
                            value={countryForm.phone_prefix}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                phone_prefix: e.target.value,
                              })
                            }
                            placeholder="+225"
                            required
                          />
                        </div>
                        <div>
                          <Label>Devise par Défaut *</Label>
                          <select
                            value={countryForm.default_currency}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                default_currency: e.target.value,
                              })
                            }
                            className="w-full p-2 border rounded-lg"
                            required
                          >
                            {availableCurrencies.map((curr) => (
                              <option key={curr.code} value={curr.code}>
                                {curr.code} - {curr.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <Label>Fuseau Horaire</Label>
                          <Input
                            value={countryForm.timezone}
                            onChange={(e) =>
                              setCountryForm({
                                ...countryForm,
                                timezone: e.target.value,
                              })
                            }
                            placeholder="Africa/Abidjan"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 rounded-lg">
                        <Switch
                          checked={countryForm.is_active}
                          onCheckedChange={(checked) =>
                            setCountryForm({
                              ...countryForm,
                              is_active: checked,
                            })
                          }
                        />
                        <Label>Pays actif sur la plateforme</Label>
                      </div>

                      <div className="border-t pt-4">
                        <Label className="text-lg mb-3 block">
                          Opérateurs Mobiles
                        </Label>
                        <div className="grid md:grid-cols-3 gap-3 mb-3">
                          <Input
                            placeholder="Code (orange-ci)"
                            value={operatorInput.code}
                            onChange={(e) =>
                              setOperatorInput({
                                ...operatorInput,
                                code: e.target.value,
                              })
                            }
                          />
                          <Input
                            placeholder="Nom (Orange CI)"
                            value={operatorInput.name}
                            onChange={(e) =>
                              setOperatorInput({
                                ...operatorInput,
                                name: e.target.value,
                              })
                            }
                          />
                          <div className="flex gap-2">
                            <Input
                              placeholder="URL Logo"
                              value={operatorInput.logo}
                              onChange={(e) =>
                                setOperatorInput({
                                  ...operatorInput,
                                  logo: e.target.value,
                                })
                              }
                            />
                            <Button
                              type="button"
                              onClick={handleAddOperator}
                              size="sm"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {countryForm.operators.map((op, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                {op.logo && (
                                  <img
                                    src={op.logo}
                                    alt={op.name}
                                    className="w-8 h-8 object-contain rounded"
                                  />
                                )}
                                <div>
                                  <p className="font-semibold">{op.name}</p>
                                  <p className="text-xs text-gray-500">
                                    {op.code}
                                  </p>
                                </div>
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveOperator(index)}
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowCountryDialog(false)}
                        >
                          Annuler
                        </Button>
                        <Button type="submit" className="">
                          {editingCountry ? "Mettre à jour" : "Créer"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                <Dialog
                  open={showCurrencyDialog}
                  onOpenChange={(open) => {
                    setShowCurrencyDialog(open);
                    if (!open) resetCurrencyForm();
                  }}
                >
                  <DialogTrigger asChild>
                    <Button className="">
                      <Plus className="w-5 h-5 mr-2" />
                      Nouvelle Devise
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>
                        {editingCurrency
                          ? "Modifier la Devise"
                          : "Ajouter une Devise"}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCurrencySubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>Code ISO *</Label>
                          <Input
                            value={currencyForm.code}
                            onChange={(e) =>
                              setCurrencyForm({
                                ...currencyForm,
                                code: e.target.value.toUpperCase(),
                              })
                            }
                            placeholder="XOF, USD, EUR..."
                            maxLength={3}
                            required
                          />
                        </div>
                        <div>
                          <Label>Nom *</Label>
                          <Input
                            value={currencyForm.name}
                            onChange={(e) =>
                              setCurrencyForm({
                                ...currencyForm,
                                name: e.target.value,
                              })
                            }
                            placeholder="Franc CFA"
                            required
                          />
                        </div>
                        <div>
                          <Label>Symbole *</Label>
                          <Input
                            value={currencyForm.symbol}
                            onChange={(e) =>
                              setCurrencyForm({
                                ...currencyForm,
                                symbol: e.target.value,
                              })
                            }
                            placeholder="FCFA, $, €..."
                            required
                          />
                        </div>
                        <div>
                          <Label>Taux de Change (vers XOF)</Label>
                          <Input
                            type="number"
                            step="0.0001"
                            value={currencyForm.exchange_rate_to_base}
                            onChange={(e) =>
                              setCurrencyForm({
                                ...currencyForm,
                                exchange_rate_to_base: parseFloat(
                                  e.target.value
                                ),
                              })
                            }
                            placeholder="1"
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            1 {currencyForm.code} ={" "}
                            {currencyForm.exchange_rate_to_base} XOF
                          </p>
                        </div>
                        <div>
                          <Label>Nombre de Décimales</Label>
                          <Input
                            type="number"
                            min="0"
                            max="4"
                            value={currencyForm.decimal_places}
                            onChange={(e) =>
                              setCurrencyForm({
                                ...currencyForm,
                                decimal_places: parseInt(e.target.value),
                              })
                            }
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4  rounded-lg">
                        <Switch
                          checked={currencyForm.is_active}
                          onCheckedChange={(checked) =>
                            setCurrencyForm({
                              ...currencyForm,
                              is_active: checked,
                            })
                          }
                        />
                        <Label>Devise active sur la plateforme</Label>
                      </div>

                      <div className="flex justify-end gap-3 pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowCurrencyDialog(false)}
                        >
                          Annuler
                        </Button>
                        <Button type="submit">
                          {editingCurrency ? "Mettre à jour" : "Créer"}
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pays</TableHead>
                  <TableHead>Préfixe</TableHead>
                  <TableHead>Devise</TableHead>
                  <TableHead>Opérateurs</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCountries.map((country) => (
                  <TableRow key={country.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{country.flag}</span>
                        <div>
                          <div className="font-medium">{country.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {country.code}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono">
                      {country.phone_prefix}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {country.default_currency}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        {country.operators.slice(0, 2).map((op, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            {op.logo && (
                              <img
                                src={op.logo}
                                alt={op.name}
                                className="w-4 h-4 rounded"
                              />
                            )}
                            <span className="text-xs">{op.name}</span>
                          </div>
                        ))}
                        {country.operators.length > 2 && (
                          <span className="text-xs text-muted-foreground">
                            +{country.operators.length - 2} autres
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(country.is_active)}
                      >
                        {country.is_active ? (
                          <>
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Actif
                          </>
                        ) : (
                          <>
                            <XCircle className="mr-1 h-3 w-3" />
                            Inactif
                          </>
                        )}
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
                          onClick={() => handleEdit(country)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleStatus(country)}
                          className={
                            country.is_active
                              ? "text-orange-600"
                              : "text-green-600"
                          }
                        >
                          {country.is_active ? (
                            <Clock className="h-4 w-4" />
                          ) : (
                            <CheckCircle className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(country)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredCountries.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucun pays trouvé
              </div>
            )}
          </CardContent>
        </Card>

        {/* Section Devises */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-1 items-center gap-2 flex-wrap">
                <div className="relative flex-1 max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher une devise..."
                    value={currencySearchTerm}
                    onChange={(e) => setCurrencySearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <Select
                    value={currencyStatusFilter}
                    onValueChange={setCurrencyStatusFilter}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="inactive">Inactif</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex justify-end mb-4">
              <Button size="lg" onClick={() => setShowCurrencyDialog(true)}>
                <Plus className="w-5 h-5 mr-2" />
                Ajouter une Devise
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Nom</TableHead>
                  <TableHead>Symbole</TableHead>
                  <TableHead>Taux de change</TableHead>
                  <TableHead>Décimales</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCurrencies.map((currency) => (
                  <TableRow key={currency.code}>
                    <TableCell className="font-mono font-semibold">
                      {currency.code}
                    </TableCell>
                    <TableCell>{currency.name}</TableCell>
                    <TableCell className="font-medium">
                      {currency.symbol}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <span className="text-muted-foreground">1 XOF = </span>
                        <span className="font-semibold">
                          {currency.exchange_rate_to_base.toFixed(4)}
                        </span>
                        <span className="text-muted-foreground">
                          {" "}
                          {currency.code}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{currency.decimal_places}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={getStatusColor(currency.is_active)}
                      >
                        {currency.is_active ? (
                          <>
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Actif
                          </>
                        ) : (
                          <>
                            <XCircle className="mr-1 h-3 w-3" />
                            Inactif
                          </>
                        )}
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
                          onClick={() => handleEditCurrency(currency)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteCurrency(currency)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredCurrencies.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Aucune devise trouvée
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
