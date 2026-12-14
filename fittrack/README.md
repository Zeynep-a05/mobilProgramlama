# FitTrack – Fiziksel Aktivite Takip Uygulaması

Mobil Programlama dersi laboratuvar projesi. Kullanıcılar yürüyüş, koşu ve bisiklet aktivitelerini kaydedebilir. Uygulama GPS ile rota ve mesafeyi ölçer, sensör verilerini gösterir, günlük adım hedefini takip eder, otomatik rozet verir ve yerel bildirimlerle hatırlatma yapar.

## Teslim belgeleri

- 🌐 **Tanıtım sayfası (GitHub Pages):** https://zeynep-a05.github.io/fittrack/
- 🤖 **Yapay zekâ kullanım raporu:** [YAPAY_ZEKA_RAPORU.md](YAPAY_ZEKA_RAPORU.md)
- ✅ **Test kontrol listesi (T01–T28):** [TEST_LISTESI.md](TEST_LISTESI.md)

## Kullanılan teknolojiler

| Teknoloji | Kullanım amacı |
| --- | --- |
| React Native + Expo (JavaScript) | Mobil uygulama |
| Expo Router | Sayfa geçişleri ve sekmeli navigasyon |
| Firebase Authentication | Kayıt, giriş, çıkış, şifre sıfırlama |
| Cloud Firestore | Profil, aktivite ve rozet verileri |
| AsyncStorage | Oturum kalıcılığı |
| expo-location | GPS ile konum takibi |
| react-native-maps | Rota çizimi |
| expo-sensors | Pedometer, Accelerometer, Gyroscope |
| expo-notifications | Yerel bildirimler |
| expo-haptics | Dokunsal geri bildirim |
| react-native-svg | Grafikler ve hedef göstergesi |
| expo-font, @expo-google-fonts | Marck Script ve Andika fontları |

## Özellikler

- Kullanıcı kaydı, girişi, çıkışı ve şifre sıfırlama; oturum kalıcılığı
- Dashboard: günlük adım hedefi, mesafe, süre, tahmini kalori
- Aktivite takibi: başlat / duraklat / devam et / bitir, kronometre
- GPS ile Haversine formülüne dayalı mesafe ve ortalama hız hesabı; segmentli rota
- Pedometer ile adım sayımı (desteklenmeyen cihazlarda manuel giriş)
- Accelerometer ve Gyroscope verilerinin canlı grafikleri
- Aktivite geçmişi: listeleme, filtreleme, düzenleme, silme
- Günlük, haftalık ve aylık istatistik grafikleri
- Otomatik rozet sistemi (Firestore Transaction ile tekil kayıt)
- Günlük hatırlatma, hedef ve rozet bildirimleri
- Profil, günlük hedef ve bildirim ayarları

## Proje yapısı

```
fittrack/
├── app/
│   ├── _layout.js            # Fontlar + AuthProvider + kök Stack
│   ├── index.js              # Oturuma göre yönlendirme
│   ├── (auth)/               # giris.js, kayit.js
│   ├── (main)/               # Sekmeler: dashboard, aktivite, gecmis,
│   │                         # rozetler, profil
│   └── (detay)/              # Üstte açılan sayfalar: istatistik,
│                             # sensorler, rekorlar
├── components/               # UI.js, HedefGostergesi.js, RotaHaritasi.js
├── config/firebase.js        # Firebase bağlantısı
├── constants/                # theme.js, badges.js
├── context/AuthContext.js    # Oturum yönetimi + bildirim senkronizasyonu
├── hooks/                    # useFitTrack.js, useWorkout.js
├── services/                 # firestoreService.js, notificationService.js
└── utils/calculations.js     # Tarih, süre, hız, kalori, Haversine
```

## Kurulum

```bash
git clone <repo-adresi>
cd fittrack
npm install
npx expo-doctor
npx expo start --go --clear
```

Telefon ile bilgisayar aynı ağda değilse:

```bash
npx expo start --go --tunnel
```

Paket sürümleri uyumsuzsa:

```bash
npx expo install --fix
```

## Firebase kurulumu

1. Firebase Console'da yeni bir proje oluşturun.
2. Projeye bir **Web uygulaması** ekleyin ve `firebaseConfig` nesnesini kopyalayın.
3. Bu nesneyi `config/firebase.js` dosyasındaki `firebaseConfig` ile değiştirin.
4. **Authentication → Sign-in method** bölümünde **Email/Password** sağlayıcısını etkinleştirin.
5. **Firestore Database** oluşturun (Avrupa bölgesi, production mode).
6. Aşağıdaki güvenlik kurallarını **Rules** sekmesine yapıştırıp yayınlayın.

## Firestore veri modeli

```
users/{uid}                     → name, email, dailyGoal, reminderEnabled,
                                  reminderHour, reminderMinute, createdAt
users/{uid}/activities/{id}     → type, steps, stepSource, duration, distance,
                                  distanceSource, calories, speed, date,
                                  goalAtSave, route[], createdAt
users/{uid}/achievements/{id}   → name, earnedAt
```

## Güvenlik kuralları

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isOwner(uid) {
      return request.auth != null && request.auth.uid == uid;
    }
    match /users/{uid} {
      allow read, create, update: if isOwner(uid);
      match /activities/{activityId} {
        allow read, create, update, delete: if isOwner(uid);
      }
      match /achievements/{badgeId} {
        allow read, create: if isOwner(uid);
      }
    }
  }
}
```

Her kullanıcı yalnızca kendi profil, aktivite ve rozet verilerine erişebilir.

## Expo Go ile ilgili sınırlamalar

- Android'de Expo Go üzerinden Pedometer erişimi sınırlıdır. Bu durumda manuel adım girişi kullanılır.
- GPS takibi yalnızca uygulama ön plandayken çalışır. Uygulama arka plana geçince aktivite duraklatılır.
- Uygulamada yalnızca yerel bildirimler kullanılır; uzak push bildirimleri kapsam dışındadır.

## Ek özellikler (Adım 42)

### 1. Karanlık mod

Profil ekranındaki **Görünüm → Karanlık mod** anahtarıyla açık ve koyu tema arasında geçiş yapılır.

- Tema tercihi `AsyncStorage` içinde `fittrack_theme` anahtarıyla cihazda saklanır ve uygulama yeniden açıldığında geri yüklenir.
- `constants/theme.js` içinde aynı anahtarlara sahip `LIGHT_COLORS` ve `DARK_COLORS` paletleri bulunur. Açık tema föydeki orijinal paletin aynısıdır.
- `context/ThemeContext.js` dosyasındaki `useTheme()` Hook'u etkin renkleri döndürür. Ekranlar renkleri bu Hook'tan alır.
- Marck Script ve Andika fontları iki temada da korunur.
- Koyu paletteki renkler erişilebilirlik ölçütlerine göre seçilmiştir: metinlerde en az 4,5:1, ikonlarda ve büyük başlıklarda en az 3:1 kontrast.
- Durum çubuğu, alt menü, harita ve klavye görünümü de temaya uyar.

### 2. Kişisel rekorlar

Dashboard'daki **Kişisel Rekorlar** butonu `app/(detay)/rekorlar.js` ekranını açar. Bu ekran Firestore'daki aktivitelerden şu rekorları hesaplar:

- En uzun süreli aktivite (süre, tür ve tarih)
- En uzun mesafe (km, tür ve tarih)
- En yüksek günlük adım sayısı (aynı gündeki aktivitelerin toplamı)
- En uzun aktivite serisi (`constants/badges.js` içindeki `enUzunSeri()` fonksiyonu kullanılır)

Veriler `useActivities()` Hook'u ile canlı alındığı için yeni bir aktivite kaydedildiğinde veya bir aktivite silindiğinde rekorlar otomatik güncellenir. Firestore veri modelinde değişiklik yapılmamıştır.
