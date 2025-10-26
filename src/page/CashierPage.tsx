import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  RefreshCw,
  Phone,
  FileText,
  Wallet,
  CheckCircle,
  XCircle,
  Loader,
} from "lucide-react";

interface Service {
  type: string;
  label: string;
  icon: any;
  color: string;
  description: string;
}

interface Operator {
  id: string;
  name: string;
  code: string;
  logo_url?: string;
}

export function CashierPage() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [processingTransaction, setProcessingTransaction] = useState(false);
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loadingOperators, setLoadingOperators] = useState(false);

  const [formData, setFormData] = useState({
    amount: "",
    customer_phone: "",
    customer_name: "",
    operator_code: "",
  });

  // Mock user data
  const currentUser = {
    email: "cashier@agency.com",
    full_name: "Jean Kouassi",
    balance: 2500000,
    agency_id: "1",
    location: "Cocody, Abidjan",
    point_of_sale: "POS-001",
    country: "CI",
  };

  const services: Service[] = [
    {
      type: "deposit",
      label: "Dépôt",
      icon: ArrowDownCircle,
      color: "from-green-500 to-emerald-600",
      description: "Dépôt d'argent",
    },
    {
      type: "withdrawal",
      label: "Retrait",
      icon: ArrowUpCircle,
      color: "from-blue-500 to-cyan-600",
      description: "Retrait d'argent",
    },
    {
      type: "transfer",
      label: "Transfert",
      icon: RefreshCw,
      color: "from-purple-500 to-pink-600",
      description: "Transfert d'argent",
    },
    {
      type: "recharge",
      label: "Recharge Mobile",
      icon: Phone,
      color: "from-orange-500 to-red-600",
      description: "Recharge de crédit téléphonique",
    },
    {
      type: "bill_payment",
      label: "Paiement de Facture",
      icon: FileText,
      color: "from-indigo-500 to-purple-600",
      description: "Paiement de factures",
    },
  ];

  // Mock operators
  const availableOperators: Operator[] = [
    {
      id: "1",
      name: "Orange CI",
      code: "orange-ci",
      logo_url: "https://via.placeholder.com/64/FF6600/FFFFFF?text=Orange",
    },
    {
      id: "2",
      name: "MTN CI",
      code: "mtn-ci",
      logo_url: "https://via.placeholder.com/64/FFCC00/000000?text=MTN",
    },
    {
      id: "3",
      name: "Moov CI",
      code: "moov-ci",
      logo_url: "https://via.placeholder.com/64/FF0000/FFFFFF?text=Moov",
    },
    {
      id: "4",
      name: "Telecel CI",
      code: "telecel-ci",
      logo_url: "https://via.placeholder.com/64/0000FF/FFFFFF?text=Tigo",
    },
  ];

  const loadOperators = () => {
    setLoadingOperators(true);
    setTimeout(() => {
      setOperators(availableOperators);
      setLoadingOperators(false);
    }, 500);
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setFormData({
      amount: "",
      customer_phone: "",
      customer_name: "",
      operator_code: "",
    });
    setError(null);
    setSuccess(false);

    if (service.type === "recharge") {
      loadOperators();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.amount || !formData.customer_phone) {
      setError("Veuillez remplir tous les champs obligatoires");
      setTimeout(() => setError(null), 3000);
      return;
    }

    if (selectedService?.type === "recharge" && !formData.operator_code) {
      setError("Veuillez sélectionner un opérateur");
      setTimeout(() => setError(null), 3000);
      return;
    }

    setProcessingTransaction(true);

    // Simulate transaction processing
    setTimeout(() => {
      setProcessingTransaction(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setSelectedService(null);
        setFormData({
          amount: "",
          customer_phone: "",
          customer_name: "",
          operator_code: "",
        });
      }, 2000);
    }, 2000);
  };

  return (
    <DashboardLayout breadcrumbTitle="Caisse">
      <div className="space-y-6">
        {/* Solde Actuel */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Solde Disponible</p>
                <h2 className="text-3xl font-bold mt-1">
                  {currentUser.balance.toLocaleString()} FCFA
                </h2>
              </div>
              <div className="bg-white/20 rounded-full p-4">
                <Wallet className="w-8 h-8" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 text-sm">
              <div>
                <p className="opacity-75">Caissier:</p>
                <p className="font-semibold">{currentUser.full_name}</p>
              </div>
              <div>
                <p className="opacity-75">Point de vente:</p>
                <p className="font-semibold">{currentUser.point_of_sale}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {!selectedService ? (
          /* Sélection du Service */
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Sélectionnez un Type de Transaction
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={service.type}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleServiceSelect(service)}
                  >
                    <CardContent className="p-6">
                      <div
                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mb-4`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold mb-2">
                        {service.label}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          /* Formulaire de Transaction */
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {selectedService.label} - Nouvelle Transaction
                </CardTitle>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedService(null);
                    setFormData({
                      amount: "",
                      customer_phone: "",
                      customer_name: "",
                      operator_code: "",
                    });
                  }}
                >
                  Retour
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {/* Messages de Succès/Erreur */}
              {success && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-semibold text-green-900">
                      Transaction effectuée avec succès
                    </p>
                    <p className="text-sm text-green-700">
                      Le montant a été traité correctement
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
                {/* Montant */}
                <div>
                  <Label htmlFor="amount">Montant (FCFA) *</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="10000"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    required
                    disabled={processingTransaction}
                  />
                </div>

                {/* Téléphone Client */}
                <div>
                  <Label htmlFor="customer_phone">Téléphone Client *</Label>
                  <Input
                    id="customer_phone"
                    type="tel"
                    placeholder="+225 07 00 00 0000"
                    value={formData.customer_phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        customer_phone: e.target.value,
                      })
                    }
                    required
                    disabled={processingTransaction}
                  />
                </div>

                {/* Nom Client (optionnel sauf pour recharges) */}
                {(selectedService.type === "transfer" ||
                  selectedService.type === "recharge" ||
                  selectedService.type === "bill_payment") && (
                  <div>
                    <Label htmlFor="customer_name">Nom Client</Label>
                    <Input
                      id="customer_name"
                      placeholder="Jean Kouassi"
                      value={formData.customer_name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          customer_name: e.target.value,
                        })
                      }
                      disabled={processingTransaction}
                    />
                  </div>
                )}

                {/* Sélection Opérateur pour Recharges */}
                {selectedService.type === "recharge" && (
                  <div>
                    <Label>Sélectionner l'Opérateur *</Label>
                    {loadingOperators ? (
                      <div className="flex items-center gap-2 p-4">
                        <Loader className="w-4 h-4 animate-spin" />
                        <span className="text-sm">
                          Chargement des opérateurs...
                        </span>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 mt-2">
                        {operators.map((operator) => (
                          <div
                            key={operator.id}
                            className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                              formData.operator_code === operator.code
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                            onClick={() =>
                              setFormData({
                                ...formData,
                                operator_code: operator.code,
                              })
                            }
                          >
                            <div className="flex items-center gap-3">
                              {operator.logo_url && (
                                <img
                                  src={operator.logo_url}
                                  alt={operator.name}
                                  className="w-10 h-10 rounded"
                                />
                              )}
                              <span className="font-medium">
                                {operator.name}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Informations sur la Transaction */}
                {formData.amount && (
                  <div className="p-4 bg-gray-50 rounded-lg space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Montant de la transaction:
                      </span>
                      <span className="font-semibold">
                        {parseFloat(formData.amount).toLocaleString()} FCFA
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Commission (1%):
                      </span>
                      <span className="font-semibold text-green-600">
                        +
                        {(
                          (parseFloat(formData.amount) || 0) * 0.01
                        ).toLocaleString()}{" "}
                        FCFA
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-2 mt-2">
                      <span className="text-sm font-semibold">
                        Nouveau solde:
                      </span>
                      <span className="font-bold text-blue-600">
                        {(
                          currentUser.balance +
                          (selectedService.type === "deposit"
                            ? parseFloat(formData.amount) || 0
                            : -(parseFloat(formData.amount) || 0))
                        ).toLocaleString()}{" "}
                        FCFA
                      </span>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={processingTransaction || success}
                >
                  {processingTransaction ? (
                    <>
                      <Loader className="w-5 h-5 mr-2 animate-spin" />
                      Traitement en cours...
                    </>
                  ) : (
                    <>Confirmer la Transaction</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
