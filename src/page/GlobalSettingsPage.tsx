import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Settings,
  Globe,
  Bell,
  CreditCard,
  Shield,
  Save,
  Server,
} from "lucide-react";

export function GlobalSettingsPage() {
  const [settings, setSettings] = useState({
    // Paramètres généraux
    platformName: "Plateforme d'Agrégation",
    defaultLanguage: "fr",
    defaultCurrency: "XOF",
    timezone: "Africa/Abidjan",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h",

    // Paramètres de notification
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    adminEmails: "admin@plateforme.com, support@plateforme.com",

    // Paramètres de sécurité
    twoFactorAuth: true,
    sessionTimeout: 30,
    passwordExpiryDays: 90,
    maxLoginAttempts: 5,
    encryptionEnabled: true,

    // Paramètres de paiement
    commissionRate: 2.5,
    paymentProcessor: "flutterwave",
    currencyDecimalPlaces: 0,
    minTransactionAmount: 100,
    maxTransactionAmount: 10000000,

    // Paramètres API
    apiEnabled: true,
    apiRateLimit: 1000,
    webhookUrl: "",

    // Maintenance
    maintenanceMode: false,
    maintenanceMessage: "Maintenance en cours...",
  });

  const handleChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    console.log("Sauvegarder les paramètres:", settings);
    // TODO: Implémenter la sauvegarde API
  };

  return (
    <DashboardLayout breadcrumbTitle="Paramètres Globaux">
      <div className="space-y-6">
        {/* Paramètres Généraux */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              <CardTitle>Paramètres Généraux</CardTitle>
            </div>
            <CardDescription>
              Configuration générale de la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="platformName">Nom de la Plateforme *</Label>
                <Input
                  id="platformName"
                  value={settings.platformName}
                  onChange={(e) => handleChange("platformName", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="defaultLanguage">Langue par Défaut</Label>
                <select
                  id="defaultLanguage"
                  value={settings.defaultLanguage}
                  onChange={(e) =>
                    handleChange("defaultLanguage", e.target.value)
                  }
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>
              <div>
                <Label htmlFor="defaultCurrency">Devise par Défaut</Label>
                <select
                  id="defaultCurrency"
                  value={settings.defaultCurrency}
                  onChange={(e) =>
                    handleChange("defaultCurrency", e.target.value)
                  }
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="XOF">XOF - Franc CFA</option>
                  <option value="USD">USD - Dollar US</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
              <div>
                <Label htmlFor="timezone">Fuseau Horaire</Label>
                <Input
                  id="timezone"
                  value={settings.timezone}
                  onChange={(e) => handleChange("timezone", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="dateFormat">Format de Date</Label>
                <select
                  id="dateFormat"
                  value={settings.dateFormat}
                  onChange={(e) => handleChange("dateFormat", e.target.value)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
              <div>
                <Label htmlFor="timeFormat">Format d'Heure</Label>
                <select
                  id="timeFormat"
                  value={settings.timeFormat}
                  onChange={(e) => handleChange("timeFormat", e.target.value)}
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="24h">24 heures</option>
                  <option value="12h">12 heures (AM/PM)</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Paramètres de Notification */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              <CardTitle>Paramètres de Notification</CardTitle>
            </div>
            <CardDescription>
              Configurez les canaux de notification
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="emailNotifications" className="font-semibold">
                  Notifications Email
                </Label>
                <p className="text-sm text-muted-foreground">
                  Recevoir les alertes par email
                </p>
              </div>
              <Switch
                id="emailNotifications"
                checked={settings.emailNotifications}
                onCheckedChange={(checked) =>
                  handleChange("emailNotifications", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="smsNotifications" className="font-semibold">
                  Notifications SMS
                </Label>
                <p className="text-sm text-muted-foreground">
                  Recevoir les alertes par SMS
                </p>
              </div>
              <Switch
                id="smsNotifications"
                checked={settings.smsNotifications}
                onCheckedChange={(checked) =>
                  handleChange("smsNotifications", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="pushNotifications" className="font-semibold">
                  Notifications Push
                </Label>
                <p className="text-sm text-muted-foreground">
                  Recevoir les notifications push
                </p>
              </div>
              <Switch
                id="pushNotifications"
                checked={settings.pushNotifications}
                onCheckedChange={(checked) =>
                  handleChange("pushNotifications", checked)
                }
              />
            </div>

            <div>
              <Label htmlFor="adminEmails">Emails Administrateurs</Label>
              <Textarea
                id="adminEmails"
                value={settings.adminEmails}
                onChange={(e) => handleChange("adminEmails", e.target.value)}
                placeholder="email1@example.com, email2@example.com"
                rows={2}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Séparez les emails par des virgules
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Paramètres de Sécurité */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <CardTitle>Paramètres de Sécurité</CardTitle>
            </div>
            <CardDescription>
              Configuration de la sécurité de la plateforme
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div>
                  <Label htmlFor="twoFactorAuth" className="font-semibold">
                    Authentification à Deux Facteurs
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Ajoute une couche supplémentaire de sécurité
                  </p>
                </div>
                <Switch
                  id="twoFactorAuth"
                  checked={settings.twoFactorAuth}
                  onCheckedChange={(checked) =>
                    handleChange("twoFactorAuth", checked)
                  }
                />
              </div>

              <div>
                <Label htmlFor="sessionTimeout">
                  Délai d'Expiration Session (min)
                </Label>
                <Input
                  id="sessionTimeout"
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) =>
                    handleChange("sessionTimeout", parseInt(e.target.value))
                  }
                />
              </div>

              <div>
                <Label htmlFor="passwordExpiryDays">
                  Expiration Mot de Passe (jours)
                </Label>
                <Input
                  id="passwordExpiryDays"
                  type="number"
                  value={settings.passwordExpiryDays}
                  onChange={(e) =>
                    handleChange("passwordExpiryDays", parseInt(e.target.value))
                  }
                />
              </div>

              <div>
                <Label htmlFor="maxLoginAttempts">
                  Tentatives de Connexion Max
                </Label>
                <Input
                  id="maxLoginAttempts"
                  type="number"
                  value={settings.maxLoginAttempts}
                  onChange={(e) =>
                    handleChange("maxLoginAttempts", parseInt(e.target.value))
                  }
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="encryptionEnabled" className="font-semibold">
                  Chiffrement des Données
                </Label>
                <p className="text-sm text-muted-foreground">
                  Active le chiffrement des données sensibles
                </p>
              </div>
              <Switch
                id="encryptionEnabled"
                checked={settings.encryptionEnabled}
                onCheckedChange={(checked) =>
                  handleChange("encryptionEnabled", checked)
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Paramètres de Paiement */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              <CardTitle>Paramètres de Paiement</CardTitle>
            </div>
            <CardDescription>
              Configuration des transactions et commissions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="commissionRate">Taux de Commission (%)</Label>
                <Input
                  id="commissionRate"
                  type="number"
                  step="0.1"
                  value={settings.commissionRate}
                  onChange={(e) =>
                    handleChange("commissionRate", parseFloat(e.target.value))
                  }
                />
              </div>
              <div>
                <Label htmlFor="paymentProcessor">Processeur de Paiement</Label>
                <select
                  id="paymentProcessor"
                  value={settings.paymentProcessor}
                  onChange={(e) =>
                    handleChange("paymentProcessor", e.target.value)
                  }
                  className="w-full p-2 border rounded-lg"
                >
                  <option value="flutterwave">Flutterwave</option>
                  <option value="stripe">Stripe</option>
                  <option value="paystack">Paystack</option>
                  <option value="paypal">PayPal</option>
                </select>
              </div>
              <div>
                <Label htmlFor="currencyDecimalPlaces">Décimales Devise</Label>
                <Input
                  id="currencyDecimalPlaces"
                  type="number"
                  value={settings.currencyDecimalPlaces}
                  onChange={(e) =>
                    handleChange(
                      "currencyDecimalPlaces",
                      parseInt(e.target.value)
                    )
                  }
                />
              </div>
              <div>
                <Label htmlFor="minTransactionAmount">
                  Montant Minimum (XOF)
                </Label>
                <Input
                  id="minTransactionAmount"
                  type="number"
                  value={settings.minTransactionAmount}
                  onChange={(e) =>
                    handleChange(
                      "minTransactionAmount",
                      parseInt(e.target.value)
                    )
                  }
                />
              </div>
              <div>
                <Label htmlFor="maxTransactionAmount">
                  Montant Maximum (XOF)
                </Label>
                <Input
                  id="maxTransactionAmount"
                  type="number"
                  value={settings.maxTransactionAmount}
                  onChange={(e) =>
                    handleChange(
                      "maxTransactionAmount",
                      parseInt(e.target.value)
                    )
                  }
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Paramètres API */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Server className="h-5 w-5" />
              <CardTitle>Paramètres API</CardTitle>
            </div>
            <CardDescription>
              Configuration de l'API et des webhooks
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label htmlFor="apiEnabled" className="font-semibold">
                  API Active
                </Label>
                <p className="text-sm text-muted-foreground">
                  Permettre l'accès à l'API
                </p>
              </div>
              <Switch
                id="apiEnabled"
                checked={settings.apiEnabled}
                onCheckedChange={(checked) =>
                  handleChange("apiEnabled", checked)
                }
              />
            </div>

            <div>
              <Label htmlFor="apiRateLimit">
                Limite de Débit API (req/min)
              </Label>
              <Input
                id="apiRateLimit"
                type="number"
                value={settings.apiRateLimit}
                onChange={(e) =>
                  handleChange("apiRateLimit", parseInt(e.target.value))
                }
              />
            </div>

            <div>
              <Label htmlFor="webhookUrl">URL Webhook</Label>
              <Input
                id="webhookUrl"
                value={settings.webhookUrl}
                onChange={(e) => handleChange("webhookUrl", e.target.value)}
                placeholder="https://example.com/webhook"
              />
            </div>
          </CardContent>
        </Card>

        {/* Mode Maintenance */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              <CardTitle>Mode Maintenance</CardTitle>
            </div>
            <CardDescription>
              Mettre la plateforme en maintenance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <Label
                  htmlFor="maintenanceMode"
                  className="font-semibold text-destructive"
                >
                  Mode Maintenance
                </Label>
                <p className="text-sm text-muted-foreground">
                  La plateforme sera inaccessible aux utilisateurs
                </p>
              </div>
              <Switch
                id="maintenanceMode"
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) =>
                  handleChange("maintenanceMode", checked)
                }
              />
            </div>

            {settings.maintenanceMode && (
              <div>
                <Label htmlFor="maintenanceMessage">
                  Message de Maintenance
                </Label>
                <Textarea
                  id="maintenanceMessage"
                  value={settings.maintenanceMessage}
                  onChange={(e) =>
                    handleChange("maintenanceMessage", e.target.value)
                  }
                  placeholder="Nous effectuons une maintenance..."
                  rows={3}
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Boutons d'Action */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" size="lg">
            Annuler
          </Button>
          <Button onClick={handleSave} size="lg">
            <Save className="w-5 h-5 mr-2" />
            Enregistrer les Paramètres
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
