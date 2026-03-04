# 🚀 Install Supabase - 5 Menit Setup

Panduan super cepat untuk setup Supabase di Buddy App.

## Step 1: Install Dependencies (1 menit)

```bash
npm install
```

Ini akan menginstall `@supabase/supabase-js` dan dependencies lainnya.

## Step 2: Buat Supabase Project (2 menit)

1. Buka https://supabase.com
2. Klik "Start your project"
3. Sign in dengan GitHub/Google
4. Klik "New Project"
5. Isi:
   - Name: `buddy-app`
   - Database Password: (buat password, simpan!)
   - Region: `Southeast Asia (Singapore)` atau terdekat
6. Klik "Create new project"
7. Tunggu ~2 menit project dibuat

## Step 3: Copy API Keys (30 detik)

1. Di Supabase Dashboard, klik "Settings" (⚙️) di sidebar
2. Klik "API"
3. Copy 2 values ini:
   - **Project URL** (contoh: `https://xxxxx.supabase.co`)
   - **anon public** key (string panjang yang dimulai dengan `eyJ...`)

## Step 4: Setup Environment Variables (30 detik)

1. Buat file `.env.local` di root project:

```bash
# Windows
copy .env.local.example .env.local

# Mac/Linux
cp .env.local.example .env.local
```

2. Edit `.env.local` dan paste values dari Step 3:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4eHh4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE2ODg4ODg4ODgsImV4cCI6MjAwNDQ2NDg4OH0.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Step 5: Setup Database (1 menit)

1. Di Supabase Dashboard, klik "SQL Editor" di sidebar
2. Klik "New Query"
3. Copy SEMUA SQL dari file `supabase-schema.sql`
4. Paste di SQL Editor
5. Klik "Run" atau tekan `Ctrl+Enter`
6. Tunggu sampai selesai (akan muncul "Success")

**Quick Copy:** Buka file `supabase-schema.sql` di root project, copy semua isinya.

## Step 6: Jalankan App! (10 detik)

```bash
npm run dev
```

Buka http://localhost:3000

## ✅ Verifikasi Setup

### Test 1: Sign Up
1. Buka http://localhost:3000/signup
2. Isi form dengan email baru
3. Klik Sign Up
4. Jika berhasil → redirect ke home ✅

### Test 2: Login
1. Buka http://localhost:3000/login
2. Login dengan email yang baru dibuat
3. Jika berhasil → redirect ke home ✅

### Test 3: Check Database
1. Buka Supabase Dashboard
2. Klik "Table Editor"
3. Klik table "users"
4. Lihat user yang baru dibuat ✅

## 🎉 Selesai!

Setup Supabase sudah selesai! Sekarang app sudah terhubung dengan database.

## 🔄 Mode Demo (Fallback)

Jika Supabase belum dikonfigurasi atau ada error, app masih bisa jalan dengan demo accounts:

```
Email: demo@buddy.com
Password: demo123
```

## 📚 Next Steps

### Implementasi Features
Lihat [SUPABASE_IMPLEMENTATION_CHECKLIST.md](SUPABASE_IMPLEMENTATION_CHECKLIST.md) untuk checklist implementasi.

### Contoh Code
Lihat [SUPABASE_EXAMPLES.md](SUPABASE_EXAMPLES.md) untuk contoh implementasi di setiap page.

### Troubleshooting
Jika ada masalah, lihat [SUPABASE_TROUBLESHOOTING.md](SUPABASE_TROUBLESHOOTING.md).

## 🆘 Quick Fixes

### Error: "Invalid API key"
```bash
# Restart development server
npm run dev
```

### Error: "relation does not exist"
- Jalankan ulang SQL di Step 5
- Pastikan semua SQL sudah di-run

### Error: "Row Level Security policy violation"
- Pastikan user sudah login
- Check RLS policies sudah dibuat di Step 5

## 📞 Butuh Bantuan?

1. **Quick Start:** [SUPABASE_QUICKSTART.md](SUPABASE_QUICKSTART.md)
2. **Setup Detail:** [SUPABASE_SETUP.md](SUPABASE_SETUP.md)
3. **Troubleshooting:** [SUPABASE_TROUBLESHOOTING.md](SUPABASE_TROUBLESHOOTING.md)
4. **Supabase Docs:** https://supabase.com/docs

---

**Total Time:** ~5 menit
**Difficulty:** ⭐⭐☆☆☆ (Easy)

Happy coding! 🚀
