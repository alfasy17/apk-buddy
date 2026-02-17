# 🚀 Cara Menjalankan Buddy App

## Jika Ada Error PowerShell Execution Policy

Jika Anda mendapat error seperti ini:
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled
```

### Solusi 1: Gunakan Command Prompt (CMD)
1. Buka Command Prompt (bukan PowerShell)
2. Navigate ke folder project
3. Jalankan:
```cmd
npm install
npm run dev
```

### Solusi 2: Ubah PowerShell Execution Policy
1. Buka PowerShell sebagai Administrator
2. Jalankan command ini:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
3. Ketik `Y` untuk konfirmasi
4. Tutup dan buka PowerShell baru
5. Jalankan:
```powershell
npm install
npm run dev
```

### Solusi 3: Gunakan Git Bash
1. Buka Git Bash
2. Navigate ke folder project
3. Jalankan:
```bash
npm install
npm run dev
```

## Langkah-Langkah Normal

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Development Server
```bash
npm run dev
```

### 3. Buka Browser
Buka http://localhost:3000

## Akun Demo untuk Login

```
Email: demo@buddy.com
Password: demo123

Email: alex@buddy.com
Password: alex123

Email: sarah@buddy.com
Password: sarah123
```

## Troubleshooting

### Error: Module not found
```bash
npm install
```

### Error: Port 3000 sudah digunakan
```bash
# Gunakan port lain
npm run dev -- -p 3001
```

### Error: Cannot find module 'framer-motion'
```bash
npm install framer-motion lucide-react zustand
```

### Clear Cache
```bash
# Hapus folder .next dan node_modules
rmdir /s /q .next
rmdir /s /q node_modules
npm install
npm run dev
```

## Build untuk Production

```bash
npm run build
npm start
```

## Fitur yang Bisa Dicoba

1. ✅ Login dengan akun demo
2. ✅ Lihat feed posts
3. ✅ Like & save posts (double tap untuk like)
4. ✅ Buat story (klik "Your Story")
5. ✅ Lihat story orang lain
6. ✅ Edit profile & upload foto
7. ✅ Search users & trending
8. ✅ Chat dengan animasi
9. ✅ Lihat notifications
10. ✅ Create new post

## Tips

- Gunakan Chrome atau Edge untuk pengalaman terbaik
- Enable JavaScript di browser
- Pastikan koneksi internet stabil (untuk load gambar dari Unsplash)
- Gunakan Ctrl+Shift+I untuk buka DevTools jika ada error

---

**Selamat mencoba! 🎉**
