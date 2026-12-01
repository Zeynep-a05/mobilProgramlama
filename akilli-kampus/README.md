# 🎓 Akıllı Kampüs

**Fotoğraflı ve konum tabanlı kampüs sorun bildirim uygulaması**

Mobil Programlama dersi laboratuvar çalışması kapsamında React Native ve Expo ile geliştirilmiştir.

---

## 📌 Uygulamanın Amacı

Akıllı Kampüs, öğrencilerin kampüste karşılaştıkları sorunları (bozuk kaldırım, internet bağlantısı, aydınlatma, temizlik, sınıf donanımı vb.) **fotoğraf** ve **konum bilgisiyle** birlikte kaydetmesini sağlayan bir mobil uygulamadır.

Bildirimler cihazın yerel depolama alanında saklanır. Uygulama kapatılıp yeniden açıldığında kayıtlar ve fotoğraflar korunur.

> Bu uygulama gerçek bir kurumsal arıza bildirim sistemi değil, yerel kayıt temelli bir eğitim prototipidir.

---

## ✨ Özellikler

- 📷 **Kamera ile fotoğraf çekme** (izin yönetimi dahil)
- 🖼️ **Galeriden fotoğraf seçme**
- 📍 **GPS ile konum alma** ve konum servisinin açık olup olmadığını kontrol etme
- 🗺️ **Reverse Geocoding:** koordinatları adres bilgisine dönüştürme
- 💾 **Kalıcı veri saklama:** bildirimler AsyncStorage'da, fotoğraflar uygulamanın kalıcı dosya alanında
- 📋 **Bildirim listeleme:** kategoriye göre filtreleme ve metin arama
- 🔎 **Detay sayfası:** fotoğraf, açıklama, tarih, adres ve koordinatlar
- 🗺️ **Harita görünümü:** bildirim konumunun Marker ile gösterilmesi
- 🌐 **Harici harita:** konumu Google Maps'te açma
- 🗑️ **Bildirim silme:** onay penceresi ile, fotoğraf dosyası da silinir
- 📳 **Dokunsal geri bildirim:** kayıt sonrası titreşim (destekleyen cihazlarda)
- 🔄 **Durum güncelleme:** Beklemede / İşlemde / Çözüldü
- 📤 **Paylaşma:** bildirimi diğer uygulamalar üzerinden metin olarak paylaşma

### Yapay zekâ destekli eklenen özellikler

1. **🔄 Bildirim durumu güncelleme (Görev 1):** Detay sayfasından bildirimin durumu *Beklemede*, *İşlemde* veya *Çözüldü* olarak değiştirilebilir. Her durumun kendi rengi vardır. Değişiklik `bildirimGuncelle()` fonksiyonuyla AsyncStorage'a kaydedilir ve ana sayfadaki "Bekleyen" sayısına da yansır.
2. **📤 Bildirim paylaşma (Görev 3):** React Native'in `Share` API'si ile bildirimin başlığı, kategorisi, durumu, açıklaması, tarihi, adresi ve Google Maps konum bağlantısı tek bir metin hâlinde WhatsApp, e-posta ve diğer uygulamalar üzerinden paylaşılabilir.

**Yapay zekâdan nasıl yararlanıldı:** Föydeki örnek promptlardan yola çıkılarak kod önerileri alındı. Öneriler mevcut dosya yapısına uygun hâle getirildi: güncelleme işlemi `utils/storage.js` içine ayrı bir fonksiyon olarak eklendi, Google Maps bağlantısı "Haritada Aç" ve "Paylaş" butonlarının ortak kullandığı `haritaLinki()` fonksiyonuna taşındı. Kod fiziksel cihazda test edilirken hatalar ayıklandı.

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji / Kütüphane | Kullanım amacı |
|---|---|
| React Native | Mobil uygulama geliştirme |
| Share (React Native) | Bildirimi diğer uygulamalarla paylaşma |
| Expo (SDK 58) | Geliştirme ve test ortamı |
| Expo Router | Dosya tabanlı sayfa yönlendirme |
| expo-image-picker | Kamera ve galeri erişimi |
| expo-location | GPS ve adres bilgisi |
| expo-file-system | Fotoğraf dosyalarını kalıcı saklama |
| react-native-maps | Harita ve konum işaretçisi |
| @react-native-async-storage/async-storage | Kalıcı veri saklama |
| expo-haptics | Dokunsal geri bildirim |
| Linking | Harici harita uygulamasını açma |
| StyleSheet | Arayüz tasarımı |

**Dil:** JavaScript · **Geliştirme ortamı:** Visual Studio Code · **Test ortamı:** Expo Go (fiziksel Android cihaz)

---

## 📁 Proje Yapısı

```
akilli-kampus/
├── app/
│   ├── _layout.js          # Stack navigasyon yapısı
│   ├── index.js            # Ana sayfa (istatistikler)
│   ├── yeni-bildirim.js    # Yeni bildirim formu
│   ├── bildirimler.js      # Bildirim listesi, filtre ve arama
│   └── bildirim/
│       └── [id].js         # Detay, harita, durum güncelleme ve paylaşma
├── components/
│   └── Buton.js            # Tekrar kullanılabilir buton bileşeni
├── utils/
│   └── storage.js          # AsyncStorage, dosya işlemleri ve güncelleme
├── .npmrc
├── app.json
└── package.json
```

---

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler

- Node.js ve npm
- Telefonda **Expo Go** uygulaması
- Bilgisayar ve telefonun aynı ağa bağlı olması

### Adımlar

```bash
# Depoyu klonla
git clone https://github.com/KULLANICI_ADI/akilli-kampus.git
cd akilli-kampus

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npx expo start --go --clear
```

Android'de QR kodu Expo Go içinden, iOS'ta telefonun kamera uygulamasından okutun.

Üniversite ağı cihazlar arası bağlantıyı engelliyorsa:

```bash
npx expo start --go --tunnel
```

SDK sürüm uyumsuzluğu olursa:

```bash
npx expo-doctor
npx expo install --fix
```

---

## 🧯 Karşılaşılan Sorunlar ve Çözümleri

### 1. `Unable to resolve module react-native-maps`

**Sebep:** Paket `package.json`'da listeleniyordu ama `node_modules` içine kurulmamıştı. Kurulum, aşağıdaki peer-dependency hatası yüzünden yarıda kalmıştı.

### 2. `npm error ERESOLVE` (react / react-dom sürüm çakışması)

**Sebep:** Projede `react@19.3.0` kullanılıyor. `expo-router`'ın web tarafı için çektiği `react-dom@19.3.1` ise `react@^19.3.1` istiyor. Android'de `react-dom` kullanılmadığı için bu çakışma uygulamayı etkilemiyor.

**Çözüm:** Proje köküne `.npmrc` dosyası eklendi:

```
legacy-peer-deps=true
```

Ardından `npm install` ve `npx expo start --go --clear` çalıştırıldı.

### 3. Fotoğraf kırpma ekranında onay (✓) butonu görünmüyor

**Sebep:** `allowsEditing: true` Android'in kendi kırpma ekranını açıyor. Yeni Android sürümlerinde bu ekranın üst çubuğu durum çubuğunun altında kalabiliyor.

**Çözüm:** `launchCameraAsync` ve `launchImageLibraryAsync` çağrılarında `allowsEditing: false` kullanıldı.

### 4. Kamerayla fotoğraf çekince uygulama kapanıp yeniden açılıyor

**Sebep:** Kamera açıldığında Expo Go arka plana geçiyor. Bellek yetersiz kalınca Android uygulamayı kapatıyor.

**Çözüm önerileri:**
- Geliştirici seçeneklerinde **"Etkinlikleri tutma"** ayarının kapalı olduğundan emin olmak
- Arka plandaki uygulamaları kapatmak
- `ImagePicker.getPendingResultAsync()` ile yarım kalan sonucu geri almak

---

## 📸 Ekran Görüntüleri

<!-- Görselleri screenshots/ klasörüne koyup yolları güncelle -->

| Ana Sayfa | Yeni Bildirim | Konum Bilgisi |
|---|---|---|
| ![Ana sayfa](screenshots/ana-sayfa.jpg) | ![Yeni bildirim](screenshots/yeni-bildirim.jpg) | ![Konum](screenshots/konum.jpg) |

| Bildirim Listesi | Detay ve Harita |
|---|---|
| ![Liste](screenshots/liste.jpg) | ![Detay](screenshots/detay.jpg) |

| Durum Güncelleme | Paylaşma |
|---|---|
| ![Durum güncelleme](screenshots/durum-guncelleme.jpg) | ![Paylaşma](screenshots/paylasma.jpg) |

> Ekran görüntülerinde kişisel bilgi, tanınabilir kişilerin izinsiz fotoğrafları veya paylaşılması uygun olmayan konum bilgileri yer almamaktadır.

---

## ✅ Test Kontrol Listesi

- [ ] T01: Uygulamanın açılması
- [ ] T02: Kamera erişimi
- [ ] T03: Galeri erişimi
- [ ] T04: İznin reddedilmesi
- [ ] T05: Fotoğraf seçiminin iptali
- [ ] T06: GPS erişimi
- [ ] T07: Adres bilgisi
- [ ] T08: Eksik veri kontrolü
- [ ] T09: Bildirim kaydetme
- [ ] T10: Kalıcı veri kontrolü
- [ ] T11: Kategori filtreleme
- [ ] T12: Arama
- [ ] T13: Harita görüntüleme
- [ ] T14: Harici harita
- [ ] T15: Dokunsal geri bildirim
- [ ] T16: Bildirim silme

---

## 👩‍💻 Geliştirici

**Zeynep Aydın**, Yazılım Mühendisliği
Mobil Programlama Dersi Laboratuvar Çalışması
