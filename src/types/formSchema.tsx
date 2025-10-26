import { z } from "zod";

export const organizationFormSchema = z.object({
  name: z.string().min(1),
});

export type OrganizationFormSchema = z.infer<typeof organizationFormSchema>;

export const organizationInviteUserFormSchema = z.object({
  email: z.string().min(1),
  role: z.enum(["user", "admin"]),
});

export type OrganizationInviteUserFormSchema = z.infer<
  typeof organizationInviteUserFormSchema
>;

export const acceptInvitationFormSchema = z.object({
  email: z.string().min(1),
  name: z.string().min(1),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
  token: z.string().min(1),
});

export type AcceptInvitationFormSchema = z.infer<
  typeof acceptInvitationFormSchema
>;

export const clientFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numéro de téléphone invalide"),
  address: z.string().min(5, "L'adresse doit contenir au moins 5 caractères"),
  city: z.string().min(2, "La ville doit contenir au moins 2 caractères"),
  country: z.string().min(2, "Le pays doit contenir au moins 2 caractères"),
  postalCode: z.string().optional(),
  taxId: z.string().optional(),
});

export type ClientFormSchema = z.infer<typeof clientFormSchema>;

export const productFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Le prix doit être positif"),
  currency: z.string().default("XOF"),
  sku: z.string().optional(),
  category: z.string().optional(),
  unit: z.string().min(1, "L'unité est requise"),
  taxRate: z.coerce.number().min(0).max(100).optional(),
  stock: z.coerce.number().min(0).optional(),
});

export type ProductFormSchema = z.infer<typeof productFormSchema>;
