# Edutics - Premium Online Course & Education Platform (Frontend)

Bu depo, modern web standartlarına uygun, kullanıcı dostu ve yüksek performanslı **Edutics Premium Online Course & Education Platform** projesinin Next.js (Frontend) kaynak kodlarını içerir.

Proje; Next.js 16 (App Router), React 19, Tailwind CSS v4 ve NextAuth.js v5 (Beta) gibi güncel ve kararlı teknolojiler kullanılarak geliştirilmiştir.

---

##  Öne Çıkan Özellikler

- **Kurs Yönetimi ve Arama**: Kursları listeleyen, kategoriye göre filtreleyen ve detaylı arama desteği sunan modül.
- **Etkinlik ve Bilet Sistemi**: Çeşitli etkinliklerin listelenmesi, detay sayfaları ve kullanıcıların edindiği biletleri görüntülemesi/indirmesi (html2canvas ile görsel çıktı alma).
- **Gelişmiş Profil Yönetimi**: Şifre güncelleme, profil bilgilerini düzenleme ve hesap silme işlevleri.
- **Sepet ve Ödeme Entegrasyonu**: Kursların sepete eklenmesi, sepet yönetimi ve ödeme simülasyonu adımları.
- **Sıfır Kesinti Yetkilendirme (Silent Auth Refresh)**: Access Token süresi dolmadan 30 saniye önce arka planda yenileyen mekanizma.
- **Esnek Tailwind v4 Konfigürasyonu**: Tamamen CSS tabanlı modern tema ve breakpoint yönetimi.
- **Docker ve CI/CD Uyumlu**: Multi-stage Docker yapısı ve Azure Pipelines entegrasyonu.

---

##  Teknoloji Yığını (Tech Stack)

| Teknoloji | Açıklama |
| :--- | :--- |
| **Next.js 16 & React 19** | App Router, Server Components ve Server Actions mimarisi. |
| **NextAuth.js v5 (Beta)** | Güvenli JWT tabanlı kimlik doğrulama ve Session yönetimi. |
| **Tailwind CSS v4** | CSS tabanlı yeni nesil tasarım sistemi ve tema konfigürasyonu. |
| **html2canvas** | Bilet ve sertifikaların istemci tarafında resim formatında çıktısını alma. |
| **Sonner & Swiper** | Animasyonlu bildirimler (Toasts) ve performanslı kaydırıcılar (Sliders). |
| **TypeScript** | Statik tip güvenliği. |
| **Zod** | Form doğrulama şemaları. |

---

##  Dizin Yapısı ve Mimarisi

Proje, temiz kod (clean code) prensiplerine göre katmanlı bir yapıda tasarlanmıştır:

```text
├── app/                  # Next.js App Router sayfaları, global stiller ve Server Action'lar
│   ├── actions/          # Sunucu Tarafı Eylemleri (Login, Register, Profile güncellemeleri)
│   ├── api/              # API Rotaları ve NextAuth handler entegrasyonu
│   ├── (sayfalar)/       # checkout, courses, events, faq, login, profile, register, vb.
│   ├── globals.css       # Tailwind CSS v4 ve global CSS tanımlamaları
│   ├── layout.tsx        # Ortak düzen dosyası (Header, Footer, ToastProvider)
│   └── page.tsx          # Anasayfa bileşeni (Banner, Kurslar, Etkinlikler, vb.)
├── components/           # UI Bileşenleri
│   ├── common/           # Ortak işlevsel bileşenler (Header, Footer, Kurs/Etkinlik detayları)
│   └── ui/               # Temel arayüz bileşenleri (Form, Breadcrumb, Rating, vb.)
├── constants/            # Statik veriler ve sabit tanımlamalar
├── context/              # React Context API sağlayıcıları (örn: CartProvider)
├── hooks/                # Özel React Hook'ları (useCourses, useEvents, useTickets, vb.)
├── lib/                  # Yardımcı araçlar, Zod validasyonları ve veri dönüştürücüler (mappers)
├── services/             # API isteklerinin yönetildiği ve önbelleğe (ISR) alındığı servis katmanı
├── styles/               # Ekstra statik CSS dosyaları
├── types/                # TypeScript tip tanımlamaları (NextAuth genişletmeleri dahil)
├── Dockerfile            # Multi-stage production Docker yapılandırması
├── auth.ts               # NextAuth v5 yapılandırması ve Token Refresh mantığı
└── middleware.ts         # Rota bazlı erişim koruma ve yönlendirme middleware'i
```

---

##  Kimlik Doğrulama & Güvenlik Mimarisi

Projede güvenli kimlik doğrulama süreci **NextAuth v5 (Beta)** ile kurulmuştur.

### 1. Token Refresh (Yenileme) Akışı (`auth.ts`)
- Django REST framework / SimpleJWT API'si ile entegre çalışır.
- Access Token'ın süresini (`exp` claim) kütüphane bağımlılığı olmadan base64 çözücü ile doğrudan okur (`decodeJwtExpiry`).
- Token'ın süresinin dolmasına **30 saniye kala (Refresh Buffer)** arka planda otomatik olarak yeni bir Access Token talep eder.
- Refresh token geçerliliğini yitirdiğinde, istemciye `"RefreshTokenExpired"` hata bayrağını göndererek güvenli bir şekilde çıkış yapılmasını sağlar.

### 2. Rota Koruması (`middleware.ts`)
Uygulamada iki tür özel rota grubu bulunur:
- **Korumalı Rotalar (`PROTECTED_ROUTES`)**: `/dashboard`, `/profile`, `/my-courses`, `/checkout`, `/my-tickets`, `/my-home`. Giriş yapmamış kullanıcılar otomatik olarak `/login` sayfasına yönlendirilir (geldiği sayfa `callbackUrl` parametresiyle saklanır).
- **Ziyaretçi Rotaları (`AUTH_ROUTES`)**: `/login`, `/register`. Giriş yapmış kullanıcılar bu sayfalara erişmek istediğinde doğrudan anasayfaya (`/`) yönlendirilir.

---

##  Veri Katmanı ve Servisler

Bütün backend API çağrıları `services/` klasöründe toplanmıştır:
- Servisler, `lib/fetchJson.ts` üzerinden Next.js'in önbellekleme (ISR - Incremental Static Regeneration) yeteneklerini kullanır (`next: { revalidate: ... }`).
- **Mappers (Dönüştürücüler)**: API'den gelen ham veriler, `lib/mappers/` klasöründeki mapper'lar vasıtasıyla TypeScript arayüzlerine dönüştürülerek UI bileşenlerinin backend şemalarındaki değişikliklerden etkilenmesi engellenir.
- **Validasyonlar**: `lib/validations/` altındaki Zod ve özel fonksiyonlar (örn. şifre gücü hesaplayıcı) hem sunucu (Server Actions) hem de istemci tarafında ortak doğrulamayı garanti eder.

---

##  CI/CD ve Canlıya Geçiş (Deployment)

Proje, konteynerleştirilmiş dağıtım modelini benimser.

###  Dockerfile Yapısı
Dockerfile, üretim ortamında optimum performans ve güvenlik sağlamak amacıyla iki aşamalı (**multi-stage**) oluşturulmuştur:
1. **Build Aşaması (`builder`)**: Bağımlılıkları yükler ve Next.js'i bağımsız (`standalone`) modda derler.
2. **Runner Aşaması (`runner`)**: Alpine tabanlı Node imajında sadece derlenen `standalone` çıktıları ve statik dosyaları barındırarak minimum imaj boyutu (yaklaşık 150MB) elde eder.

###  Azure DevOps Pipeline (`azure-pipelines.yml`)
Pipeline, `main` dalına gelen güncellemelerle tetiklenir:
1. Çevre değişkenlerini (`NEXT_PUBLIC_API_URL` vb.) build argümanı olarak Docker'a geçer.
2. Oluşturulan Docker imajını **Azure Container Registry (ACR)** üzerine `latest` etiketiyle yükler.
3. Dağıtım yapılacak sunucuya SSH (`onlinecourse-vm-conn`) ile bağlanır, güncel imajı çeker, eski konteyneri durdurup yenisini ayağa kaldırır (`docker run -d --name frontend-app`).

---

##  Lokal Kurulum ve Çalıştırma

### Gereksinimler
- Node.js v20 veya üzeri
- npm (veya yarn / pnpm / bun)

### 1. Depoyu Klonlayın
```bash
git clone https://github.com/online-courses-grup8/Frontend
cd frontend
```

### 2. Çevre Değişkenlerini Ayarlayın
Proje dizininde bir `.env.local` dosyası oluşturun ve aşağıdaki şablona göre değerleri doldurun:

```env
NEXT_PUBLIC_ASSET_URL=https://bsonlinecourse.blob.core.windows.net/media/assets
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSy...

# NextAuth için rastgele 32 baytlık Base64 anahtarı
AUTH_SECRET=HWyRoQcZX/...

# Uygulamanın çalıştığı URL
NEXTAUTH_URL=http://localhost:3000
```

### 3. Bağımlılıkları Yükleyin
```bash
npm install
```

### 4. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```
Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açarak uygulamayı test edebilirsiniz.

### 5. Production Derlemesi
Uygulamayı yerelde derlemek ve canlı sürümünü test etmek için:
```bash
npm run build
npm run start
```
