import {
  LayoutDashboard,
  Building2,
  Users,
  Globe,
  Settings,
  Coins,
  Briefcase,
  BarChart3,
  CreditCard,
  ArrowLeftRight,
  DollarSign,
} from "lucide-react";

export type UserType = "superadmin" | "master_admin";
export type UserRole = "admin" | "user";

export interface NavItem {
  title: string;
  url: string;
  icon: any;
  isActive?: boolean;
  items?: NavItem[];
}

// Menu pour Super Admin
export const superAdminMenu: NavItem[] = [
  {
    title: "Dashboard Global",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Gestion des Masters",
    url: "/masters",
    icon: Building2,
  },
  {
    title: "Gestion des Pays & Devises",
    url: "/countries-currencies",
    icon: Globe,
  },
  {
    title: "Paramètres Globaux",
    url: "/global-settings",
    icon: Settings,
  },
  {
    title: "Gestion des utilisateurs",
    url: "/users-management",
    icon: Users,
  },
  {
    title: "Rapports",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
];

// Menu pour Master Admin
export const masterAdminMenu: NavItem[] = [
  {
    title: "Dashboard Master",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Gestion des Agences",
    url: "/agencies",
    icon: Building2,
  },
  {
    title: "Gestion des Utilisateurs",
    url: "/users-management",
    icon: Users,
  },
  {
    title: "Gestion des Abonnements",
    url: "/subscriptions",
    icon: CreditCard,
  },
  {
    title: "Services",
    url: "/services",
    icon: Briefcase,
  },
  {
    title: "Commissions",
    url: "/commissions",
    icon: Coins,
  },
  {
    title: "Rapports",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
];

// Menu pour Administrateur (admin)
export const adminMenu: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Caisse",
    url: "/cashier",
    icon: DollarSign,
  },
  {
    title: "Mes Transactions",
    url: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    title: "Rapports",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "Gestion Masters",
    url: "/masters",
    icon: Building2,
  },
  {
    title: "Gestion Agences",
    url: "/agencies",
    icon: Building2,
  },
  {
    title: "Utilisateurs",
    url: "/users",
    icon: Users,
  },
  {
    title: "Services",
    url: "/services",
    icon: Briefcase,
  },
  {
    title: "Commissions",
    url: "/commissions",
    icon: Coins,
  },
  {
    title: "Transferts",
    url: "/transfers",
    icon: ArrowLeftRight,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
];

// Menu pour Utilisateur standard
export const userMenu: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Caisse",
    url: "/cashier",
    icon: DollarSign,
  },
  {
    title: "Mes Transactions",
    url: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    title: "Rapports",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "Paramètres",
    url: "/settings",
    icon: Settings,
  },
];

// Fonction pour obtenir le menu selon le rôle
export function getMenuByRole(
  user_type?: UserType,
  role?: UserRole
): NavItem[] {
  if (user_type === "superadmin") {
    return superAdminMenu;
  }

  if (user_type === "master_admin") {
    return masterAdminMenu;
  }

  if (role === "admin") {
    return adminMenu;
  }

  return userMenu;
}
