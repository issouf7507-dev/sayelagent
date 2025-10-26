import React, { useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { FileText, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
// import { registerUser } from "../services/registerService";
import type { RegisterDTO } from "../types";
import { toast } from "sonner";
// import toast from "react-hot-toast";

interface RegisterPageProps {
  isAuthenticated: boolean;
  onLogin: () => void;
}

export const RegisterPage = () =>
  //   {
  //   isAuthenticated,
  //   onLogin,
  // }
  {
    const [formData, setFormData] = useState<RegisterDTO>({
      name: "",
      email: "",
      password: "",
      organizationName: "",
    });
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();

    // if (isAuthenticated) {
    //   return <Navigate to="/dashboard" replace />;
    // }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      // Validation côté client
      // if (
      //   !formData.name ||
      //   !formData.email ||
      //   !formData.password ||
      //   !formData.organizationName
      // ) {
      //   toast.error("Veuillez remplir tous les champs");
      //   return;
      // }

      // if (formData.password !== confirmPassword) {
      //   toast.error("Les mots de passe ne correspondent pas");
      //   return;
      // }

      // if (formData.password.length < 6) {
      //   toast.error("Le mot de passe doit contenir au moins 6 caractères");
      //   return;
      // }

      // setIsLoading(true);

      // try {
      //   const response = await registerUser(formData);

      //   console.log(response);
      //   if (response.success) {
      //     navigate("/login");
      //   } else {
      //     toast.error(response.message || "Erreur lors de la création du compte");
      //   }
      //   //   if (response.success) {
      //   //     toast.success(
      //   //       "Compte créé avec succès ! Vous pouvez maintenant vous connecter."
      //   //     );
      //   //     // Rediriger vers la page de login après un délai
      //   //     setTimeout(() => {
      //   //       //   onLogin();
      //   //     //   navigate("/login");
      //   //     }, 2000);
      //   //   } else {
      //   //     toast.error(response.message || "Erreur lors de la création du compte");
      //   //   }
      // } catch (error) {
      //   toast.error("Erreur lors de la création du compte");
      // } finally {
      //   setIsLoading(false);
      // }
    };

    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="flex items-center space-x-2">
                <FileText className="h-12 w-12 text-primary" />
                <div>
                  <h1 className="text-3xl font-bold text-primary">
                    {/* FNE Bridge */}
                  </h1>
                  <p className="text-muted-foreground text-sm">
                    {/* Certification de factures */}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Créer un compte</CardTitle>
              <CardDescription>
                Créez votre compte et votre organisation FNE Bridge
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Nom complet
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Votre nom complet"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Adresse email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="organizationName"
                    className="text-sm font-medium"
                  >
                    Nom de l'organisation
                  </label>
                  <Input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    placeholder="Nom de votre entreprise"
                    value={formData.organizationName}
                    onChange={handleInputChange}
                    disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Votre mot de passe"
                      value={formData.password}
                      onChange={handleInputChange}
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium"
                  >
                    Confirmer le mot de passe
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirmez votre mot de passe"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={isLoading}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading && (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  )}
                  Créer le compte
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Vous avez déjà un compte ?{" "}
                  <Link
                    to="/login"
                    className="text-primary hover:underline font-medium"
                  >
                    Se connecter
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };
