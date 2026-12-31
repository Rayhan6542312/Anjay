import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Nama minimal 2 karakter').max(100, 'Nama terlalu panjang'),
  email: z.string().trim().toLowerCase().email('Format email tidak valid').max(200),
  message: z.string().trim().min(10, 'Pesan minimal 10 karakter').max(5000, 'Pesan terlalu panjang'),
  honeypot: z.string().max(0).optional()
})

export const pinSchema = z.object({
  pin: z.string().trim().regex(/^\d{6}$/, 'PIN harus 6 digit angka')
})

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Format email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi')
})

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(120),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9-]+$/, 'Slug hanya boleh huruf kecil, angka, dan strip')
    .min(2)
    .max(80),
  subtitle: z.string().trim().min(2).max(160),
  description: z.string().trim().min(20).max(5000),
  coverImage: z.string().trim().url('Cover harus URL valid'),
  gallery: z.array(z.string().url()).default([]),
  techStack: z.array(z.string().trim().min(1)).min(1, 'Minimal 1 tech').default([]),
  category: z.string().trim().min(1).max(40),
  status: z.enum(['draft', 'published']).default('draft'),
  downloadUrl: z.string().trim().url().optional().or(z.literal('')),
  visitUrl: z.string().trim().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  order: z.number().int().min(0).default(0)
})

export function formatZodErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const path = issue.path.join('.')
    if (!errors[path]) errors[path] = issue.message
  }
  return errors
}
