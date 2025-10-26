# Système de Gestion d'Agrégation

Application web de gestion avec système d'authentification et navigation basée sur les rôles.

## 📋 Aperçu

Cette application implémente un système complet de gestion avec 4 niveaux d'accès :

- **Super Admin** : Accès global à toute la plateforme
- **Master Admin** : Accès limité à une structure master
- **Administrateur** : Accès de niveau administration avec gestion avancée
- **Utilisateur** : Accès standard avec fonctionnalités de base

## ✨ Fonctionnalités Implémentées

### 1. Système d'Authentification et Rôles

#### Contexte d'Authentification (`src/contexts/AuthContext.tsx`)

- Gestion des utilisateurs avec rôles dynamiques
- Utilisateur par défaut : **Super Admin**
- Types : `UserType` (superadmin, master_admin) et `UserRole` (admin, user)
- Fonctions : `login()`, `logout()`, et `useAuth()` hook

#### Configuration de Navigation (`src/data/navigationData.ts`)

- Menus personnalisés selon le rôle de l'utilisateur
- 4 configurations de menu distinctes :
  - `superAdminMenu` : 6 fonctionnalités (Dashboard, Masters, Pays & Devises, Paramètres, Utilisateurs, Rapports)
  - `masterAdminMenu` : 7 fonctionnalités (Dashboard, Agences, Utilisateurs, Abonnements, Services, Commissions, Rapports)
  - `adminMenu` : 10 fonctionnalités (incluant gestion avancée)
  - `userMenu` : 4 fonctionnalités de base (Dashboard, Caisse, Transactions, Rapports)

### 2. Navigation Dynamique

#### Sidebar (`src/components/app-sidebar.tsx`)

- Menu adaptatif selon le rôle
- Affichage automatique des options disponibles
- Support du mode icon-only (sidebar repliable)

#### Navigation (`src/components/nav-main.tsx`)

- Intégration avec React Router
- Navigation dynamique avec état actif
- Tooltips pour meilleure UX

### 3. Layout Réutilisable

#### DashboardLayout (`src/components/DashboardLayout.tsx`)

- Composant de layout centralisé
- Gestion de la sidebar, header et breadcrumb
- Props personnalisables :
  - `breadcrumbTitle` : Titre affiché dans le breadcrumb
  - `showBreadcrumb` : Masquer/afficher le breadcrumb (défaut: true)

**Avant** (~53 lignes de code par page) :

```tsx
<SidebarProvider>
  <AppSidebar />
  <SidebarInset>
    <header>...</header>
    <div>...</div>
  </SidebarInset>
</SidebarProvider>
```

**Après** (~13 lignes de code par page) :

```tsx
<DashboardLayout breadcrumbTitle="Gestion des Masters">
  {/* Contenu personnalisé */}
</DashboardLayout>
```

### 4. Pages Créées

#### Pages Principales

- ✅ `DashboardPage` : Tableau de bord avec informations du rôle
- ✅ `MastersPage` : Gestion des masters
- ✅ `CountriesCurrenciesPage` : Gestion des pays et devises
- ✅ `GlobalSettingsPage` : Paramètres globaux
- ✅ `UsersManagementPage` : Gestion des utilisateurs
- ✅ `ReportsPage` : Rapports et statistiques

#### Pages Master Admin

- ✅ `AgenciesPage` : Gestion des agences
- ✅ `UsersPage` : Gestion des utilisateurs
- ✅ `SubscriptionsPage` : Gestion des abonnements
- ✅ `ServicesPage` : Gestion des services
- ✅ `CommissionsPage` : Gestion des commissions

#### Pages Utilisateur/Admin

- ✅ `CashierPage` : Gestion de la caisse
- ✅ `TransactionsPage` : Mes transactions
- ✅ `TransfersPage` : Gestion des transferts
- ✅ `SettingsPage` : Paramètres du compte

### 5. Composants Utilitaires

#### RoleSwitcher (`src/components/RoleSwitcher.tsx`)

- Outil de démonstration pour tester les différents rôles
- Accessible uniquement depuis la page Paramètres
- 4 rôles disponibles en mode démo

#### TeamSwitcher (`src/components/team-switcher.tsx`)

- Affichage du nom de l'application "Agregation"
- Fallback quand aucune équipe n'est configurée

#### NavUser (`src/components/nav-user.tsx`)

- Affichage des informations utilisateur
- Menu déroulant avec options (Mon Compte, Notifications, Déconnexion)
- Fonction de logout intégrée

## 🏗️ Structure du Projet

```
src/
├── components/
│   ├── app-sidebar.tsx          # Sidebar principale avec navigation
│   ├── DashboardLayout.tsx      # Layout réutilisable pour toutes les pages
│   ├── Layout.tsx                # Layout de base
│   ├── nav-main.tsx             # Navigation principale
│   ├── nav-user.tsx             # Affichage utilisateur
│   ├── RoleSwitcher.tsx         # Outil de changement de rôle (démo)
│   ├── team-switcher.tsx        # Sélecteur d'équipe
│   ├── theme-provider.tsx       # Gestion des thèmes
│   └── ui/                       # Composants UI (shadcn/ui)
├── contexts/
│   └── AuthContext.tsx          # Contexte d'authentification
├── data/
│   └── navigationData.ts        # Configuration des menus par rôle
├── page/
│   ├── LoginPage.tsx           # Page de connexion
│   ├── RegisterPage.tsx        # Page d'inscription
│   ├── DashboardPage.tsx       # Dashboard principal
│   ├── SettingsPage.tsx        # Page de paramètres
│   └── [Autres pages...]      # Pages fonctionnelles
├── types/
│   └── index.ts               # Définitions TypeScript
└── App.tsx                     # Configuration des routes
```

## 🎯 Système de Rôles

### Super Admin (`user_type: "superadmin"`)

Accès complet à toutes les fonctionnalités :

- ✅ Dashboard Global
- ✅ Gestion des Masters
- ✅ Gestion des Pays & Devises
- ✅ Paramètres Globaux
- ✅ Gestion des utilisateurs
- ✅ Rapports
- ✅ Paramètres

### Master Admin (`user_type: "master_admin"`)

Accès à une structure master :

- ✅ Dashboard Master
- ✅ Gestion des Agences
- ✅ Gestion des Utilisateurs
- ✅ Gestion des Abonnements
- ✅ Services
- ✅ Commissions
- ✅ Rapports
- ✅ Paramètres

### Administrateur (`role: "admin"`)

Accès administratif étendu :

- ✅ Dashboard
- ✅ Caisse
- ✅ Mes Transactions
- ✅ Rapports
- ✅ Gestion Masters
- ✅ Gestion Agences
- ✅ Utilisateurs
- ✅ Services
- ✅ Commissions
- ✅ Transferts
- ✅ Paramètres

### Utilisateur (`role: "user"`)

Accès standard :

- ✅ Dashboard
- ✅ Caisse
- ✅ Mes Transactions
- ✅ Rapports
- ✅ Paramètres

## 🚀 Utilisation

### Démarrage du Projet

```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev

# L'application sera accessible sur http://localhost:5173
```

### Tester les Différents Rôles

1. **Accès par défaut** : L'utilisateur est connecté en tant que **Super Admin**
2. **Changer de rôle** :
   - Naviguez vers "Paramètres" dans la sidebar
   - Utilisez le sélecteur "Changer de rôle (Mode Démo)"
   - Sélectionnez le rôle souhaité
   - Le menu de navigation se met à jour automatiquement

### Parcours de Navigation

Le système gère automatiquement :

- **Affichage des menus** selon le rôle actuel
- **Routes protégées** (prêt à implémenter)
- **Breadcrumbs** dynamiques
- **Navigation** entre les pages

## 🔧 Configuration Technique

### Technologies Utilisées

- **React** 18+ avec TypeScript
- **React Router** pour la navigation
- **Vite** comme build tool
- **Tailwind CSS** pour le styling
- **shadcn/ui** pour les composants UI
- **Lucide React** pour les icônes

### Configuration TypeScript

- `verbatimModuleSyntax: true` nécessite l'utilisation de `import type` pour les types
- Types centralisés dans `src/data/navigationData.ts`
- Imports typés dans tous les composants

## 📝 Notes Importantes

1. **Le rôle par défaut** est **Super Admin** pour faciliter le développement
2. **Le RoleSwitcher** est disponible uniquement en mode démonstration
3. **En production**, les rôles seront gérés via le système d'authentification
4. **Tous les layouts** utilisent désormais le composant `DashboardLayout` pour éviter la duplication de code
5. **Chaque rôle** voit uniquement les options de menu correspondant à ses permissions

## 🎨 Améliorations Apportées

- ✅ **DRY** : Élimination de la duplication de code (layout unique)
- ✅ **Maintenance** : Code centralisé et facile à maintenir
- ✅ **Cohérence** : Breadcrumbs et headers uniformes
- ✅ **Type Safety** : Types TypeScript stricts
- ✅ **UX** : Navigation intuitive et responsive
- ✅ **Performance** : Architecture optimisée avec hooks React

## 📚 Documentation des Composants

### DashboardLayout

```tsx
interface DashboardLayoutProps {
  children: ReactNode;
  breadcrumbTitle: string;
  showBreadcrumb?: boolean;
}
```

### useAuth Hook

```tsx
const { user, login, logout } = useAuth();
// user: Utilisateur actuel
// login(userData): Connecter un utilisateur
// logout(): Déconnecter l'utilisateur
```

### getMenuByRole

```tsx
getMenuByRole(user_type?: UserType, role?: UserRole): NavItem[]
// Retourne le menu approprié selon le rôle
```

## 🔐 Sécurité

- Routes protégées prêtes à être implémentées
- Gestion des permissions par rôle
- Déconnexion fonctionnelle avec redirection
- Types stricts pour éviter les erreurs de typage

## 🚦 Prochaines Étapes

- [ ] Implémenter les routes protégées avec des guards
- [ ] Connecter l'authentification à un backend
- [ ] Ajouter la persistance des sessions
- [ ] Implémenter les fonctionnalités métier pour chaque page
- [ ] Ajouter les tests unitaires et d'intégration

---

**Développé avec ❤️ pour la gestion d'agrégation**

/////////
