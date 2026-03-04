# 📱 Navbar Flow - Buddy App

## ✅ Navbar Hanya Muncul Setelah Login

### 🚫 Halaman TANPA Navbar (Sebelum Login):

1. **Welcome Page** (`/`)
   - Splash screen dengan logo Buddy
   - Auto-redirect ke onboarding
   - ❌ Tidak ada navbar

2. **Onboarding** (`/onboarding`)
   - 3 slide pengenalan app
   - Tombol Next/Skip di bawah
   - ❌ Tidak ada navbar

3. **Login** (`/login`)
   - Form login
   - Link ke signup
   - ❌ Tidak ada navbar

4. **Sign Up** (`/signup`)
   - Form registrasi
   - Link ke login
   - ❌ Tidak ada navbar

---

### ✅ Halaman DENGAN Navbar (Setelah Login):

1. **Homepage** (`/home`)
   - ✅ Navbar dengan Home active (purple)
   - Feed posts & stories
   - Tombol Plus di tengah

2. **Search** (`/search`)
   - ✅ Navbar dengan Search active (blue)
   - Trending & explore
   - Tombol Plus di tengah

3. **Create Post** (`/create`)
   - ✅ Navbar dengan Create active (green-blue-purple)
   - Upload foto & caption
   - Tombol Plus di tengah dengan glow

4. **Notifications** (`/notifications`)
   - ✅ Navbar dengan Likes active (pink)
   - List notifikasi
   - Badge counter (3)

5. **Profile** (`/profile`)
   - ✅ Navbar dengan Profile active (pink-purple)
   - User info & posts grid
   - Tombol Plus di tengah

6. **Edit Profile** (`/profile/edit`)
   - ✅ Navbar dengan Profile active
   - Form edit profile
   - Upload foto profil

7. **Story Viewer** (`/stories/[id]`)
   - ❌ Tidak ada navbar (fullscreen)
   - Swipe untuk navigasi

8. **Story Create** (`/story/create`)
   - ❌ Tidak ada navbar (fullscreen)
   - Canvas untuk create story

9. **Chat** (`/chat`)
   - ✅ Navbar dengan icon chat
   - List conversations

---

## 🎯 User Flow:

```
Welcome (no navbar)
    ↓
Onboarding (no navbar)
    ↓
Login (no navbar)
    ↓
✅ HOME (navbar muncul!)
    ↓
Semua halaman utama punya navbar
```

---

## 🎨 Navbar Design per Halaman:

### Homepage:
- Active: Home (purple gradient)
- Plus: Purple-Pink-Blue gradient

### Search:
- Active: Search (blue gradient)
- Plus: Purple-Pink-Blue gradient

### Create:
- Active: Create (green-blue-purple gradient)
- Plus: Green-Blue-Purple gradient dengan glow
- Active indicator: Green dot

### Notifications:
- Active: Likes (pink gradient)
- Plus: Purple-Pink-Blue gradient
- Badge: Red counter (3)

### Profile:
- Active: Profile (pink-purple gradient)
- Plus: Purple-Pink-Blue gradient
- Avatar mini dengan gradient

---

## 📐 Navbar Specifications:

### Position:
- Fixed bottom-0
- Z-index: 50
- Max-width: 2xl
- Padding: px-6 py-4

### Background:
- Glass morphism
- Gradient: white → white/95 → white/80
- Backdrop blur: xl
- Border top dengan warna tema
- Shadow: 2xl

### Plus Button (Center):
- Size: 16x16
- Position: -mt-8 (elevated)
- Border: 4px white
- Gradient sesuai halaman
- Glow effect dengan pulse
- Shine overlay

### Icon Buttons:
- Size: 12x12
- Rounded: 2xl
- Labels di bawah
- Hover: y -4px
- Active: Gradient background + dot indicator

---

**Navbar hanya muncul setelah user login ke homepage! ✅**
