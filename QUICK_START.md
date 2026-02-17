# ⚡ Quick Start - Buddy App

## Cara Tercepat Menjalankan

### Windows (Jika PowerShell Error)

**Opsi 1: Double-click file batch**
1. Double-click file `run-dev.bat`
2. Tunggu hingga selesai install
3. Buka browser ke http://localhost:3000

**Opsi 2: Gunakan Command Prompt**
1. Tekan `Win + R`
2. Ketik `cmd` dan Enter
3. Navigate ke folder project:
   ```
   cd "C:\xampp\htdocs\apk buddy"
   ```
4. Jalankan:
   ```
   npm install
   npm run dev
   ```

**Opsi 3: Fix PowerShell (Sekali saja)**
1. Buka PowerShell sebagai Administrator
2. Jalankan:
   ```
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Ketik `Y` dan Enter
4. Setelah itu bisa pakai PowerShell normal

---

## Login Credentials

```
📧 demo@buddy.com
🔑 demo123
```

atau

```
📧 alex@buddy.com
🔑 alex123
```

---

## Error yang Mungkin Terjadi

### 1. "npm cannot be loaded"
**Solusi:** Gunakan Command Prompt (CMD) bukan PowerShell

### 2. "Module not found"
**Solusi:** 
```
npm install
```

### 3. "Port 3000 already in use"
**Solusi:**
```
npm run dev -- -p 3001
```
Lalu buka http://localhost:3001

### 4. Gambar tidak muncul
**Solusi:** Pastikan koneksi internet aktif (gambar dari Unsplash)

---

## Fitur yang Bisa Dicoba

✅ Login dengan akun demo
✅ Like posts (double tap)
✅ Create story (text & image)
✅ Edit profile & upload foto
✅ View stories dengan swipe
✅ Search & explore
✅ Chat
✅ Notifications
✅ Create post

---

**Butuh bantuan? Lihat RUN_INSTRUCTIONS.md untuk detail lengkap**
