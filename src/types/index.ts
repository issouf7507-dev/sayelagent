export interface Session {
  createdAt: string;
  email: string;
  id: string;
  lastLoginAt: string;
  name: string;
  role: "user" | "admin";
  organizations: OrganizationUserDto[];
}

export interface CreatedBy {
  createdAt: string;
  email: string;
  id: string;
  lastLoginAt: string;
  name: string;
  password: string;
  role: string;
}

export interface Organization {
  id: string;
  name: string;
  logo?: string | null;
  createdAt: string; // ISO date
  updatedAt: string; // ISO date
  active: boolean;
  createdBy?: CreatedBy;

  // users: OrganizationUser[];
  // role: "user" | "admin";
}

export interface OrganizationUser {
  organizationId: string;
  userId: string;
  user: User;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin"; // tu peux élargir si d’autres rôles
  password: string; // hashé
  createdAt: string; // ISO date
  lastLoginAt: string | null;
}

export interface Invoice {
  id: string;
  reference: string;
  client: string;
  amount: number;
  status: "pending" | "certified" | "rejected" | "processing";
  createdAt: string;
  certifiedAt?: string;
  qrCode?: string;
  downloadUrl?: string;
  errors?: string[];
  organizationId: string;
}

export interface ImportProgress {
  isImporting: boolean;
  progress: number;
  total: number;
  current: number;
  errors: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

export interface OrganizationContext {
  organizations: Organization[];
  currentOrganization: Organization | null;
  setCurrentOrganization: (org: Organization) => void;
  createOrganization: (org: Omit<Organization, "id">) => Promise<Organization>;
  isLoading: boolean;
}

export interface RegisterDTO {
  name: string;
  email: string;
  password: string;
  organizationName: string;
}

export interface RegisterResponse {
  success: boolean;
  message?: string;
  user?: User;
  errors?: string[];
}

export interface LoginDTO {
  email: string;
  password: string;
}

// dto/user.dto.ts
export interface OrganizationUserDto {
  organizationId: string;
  userId: string;
  organization: Organization;
}

export interface UserDto {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin"; // tu peux élargir si besoin
  password: string; // si tu ne veux pas l'exposer, enlève-le du DTO public
  createdAt: string;
  lastLoginAt: string | null;
  organizations: OrganizationUserDto[];
}

// dto/auth-response.dto.ts
export interface AuthResponseDto {
  success?: boolean;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
    organizationId: string;
    organizationName: string;
  };
  expiresIn?: number;
  message?: string;
}

export interface Invitation {
  createdAt: string;
  email: string;
  expiresAt: string;
  id: string;
  inviterName: string;
  organizationId: string;
  organizationName: string;
  role: string;
  status: string;
}

export interface AcceptInvitationDTO {
  token: string;
  name: string;
  password: string;
}

export interface InvitationInfo {
  email: string;

  expiresAt: string;

  inviterName: string;

  organizationName: string;
  role: string;
}

export interface AcceptInvitationResponse {
  success: boolean;
  message?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
    organizationId: string;
  };
}

export interface CreateOrganizationDTO {
  name: string;
  description?: string;
}

export interface CreateOrganizationResponse {
  success: boolean;
  message?: string;
  organization?: Organization;
  errors?: string[];
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode?: string;
  taxId?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  active: boolean;
}

export interface CreateClientDTO {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  postalCode?: string;
  taxId?: string;
}

export interface UpdateClientDTO extends Partial<CreateClientDTO> {
  active?: boolean;
}

export interface ClientResponse {
  success: boolean;
  message?: string;
  client?: Client;
  clients?: Client[];
  errors?: string[];
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  sku?: string;
  category?: string;
  unit: string;
  taxRate?: number;
  stock?: number;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  active: boolean;
}

export interface CreateProductDTO {
  name: string;
  description?: string;
  price: number;
  currency?: string;
  sku?: string;
  category?: string;
  unit: string;
  taxRate?: number;
  stock?: number;
}

export interface UpdateProductDTO extends Partial<CreateProductDTO> {
  active?: boolean;
}

export interface ProductResponse {
  success: boolean;
  message?: string;
  product?: Product;
  products?: Product[];
  errors?: string[];
}

export interface Statistics {
  totalInvoices: number;
  totalClients: number;
  totalProducts: number;
  totalRevenue: number;
  certifiedInvoices: number;
  pendingInvoices: number;
  rejectedInvoices: number;
  processingInvoices: number;
  averageInvoiceAmount: number;
  revenueGrowth: number;
  invoicesByMonth: MonthlyData[];
  revenueByMonth: MonthlyData[];
  topClients: TopClient[];
  invoicesByStatus: StatusData[];
  recentActivity: Activity[];
}

export interface MonthlyData {
  month: string;
  count: number;
  revenue?: number;
}

export interface TopClient {
  clientName: string;
  totalInvoices: number;
  totalAmount: number;
}

export interface StatusData {
  status: string;
  count: number;
  percentage: number;
}

export interface Activity {
  id: string;
  type: "invoice" | "client" | "product";
  action: string;
  description: string;
  timestamp: string;
}

export interface StatisticsResponse {
  success: boolean;
  message?: string;
  statistics?: Statistics;
  errors?: string[];
}
