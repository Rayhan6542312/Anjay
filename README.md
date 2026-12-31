# Rayhan Mods — Personal Portfolio & Mod Showcase

Next.js 14 + Prisma + PostgreSQL + Tailwind CSS dengan **2-Layer Admin Security (PIN Gate + Password Session)**.

## Sistem Keamanan Admin
1. **Layer 1 (`/admin/pin`)**: Wajib memasukkan 6-digit `ADMIN_PIN` dari `.env`. Dicek dengan `crypto.timingSafeEqual`, dilengkapi lockout otomatis 15 menit setelah 5x salah.
2. **Layer 2 (`/admin/login`)**: Setelah PIN valid (cookie `HttpOnly` + `SameSite=Strict` + HMAC-SHA256 aktif 30 menit), baru bisa login dengan email & password (`bcryptjs`) yang tersimpan di tabel `admin_users`.
3. **Middleware (`src/middleware.ts`)**: Semua route `/admin/*` dikunci otomatis.
4. **Lock & Logout (`POST /api/admin/logout`)**: Menghapus cookie PIN dan cookie session sekaligus.

## Setup Lokal
```bash
npm install
cp .env.example .env
# Isi DATABASE_URL, DIRECT_URL, AUTH_SECRET, ADMIN_PIN, ADMIN_EMAIL, ADMIN_PASSWORD
npm run prisma:push
npm run seed:admin
npm run seed:demo
npm run dev
```

Buka:
- Public: `http://localhost:3000`
- Projects: `http://localhost:3000/projects`
- Admin Gate: `http://localhost:3000/admin/pin`
