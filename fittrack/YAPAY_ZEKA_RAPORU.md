# FitTrack – Yapay Zekâ Kullanım Raporu

> `[Doldurulacak]` yazan alanları kendi deneyimine göre tamamla.

## Özellik 1 – Karanlık mod

| Başlık | Öğrenci açıklaması |
| --- | --- |
| Geliştirilen özellik | Açık / koyu tema geçişi; tercih AsyncStorage'da saklanır. |
| Kullanılan yapay zekâ aracı | Claude (Anthropic) |
| Kullanılan prompt | "Eksik bir şey kaldı mı yapmadığımız" sorusuna gelen önerilerden karanlık mod ve kişisel rekorlar seçildi, ardından "olur ikisini ekleyelim" denildi. Yapay zekâya proje klasörü ve laboratuvar föyü verildi. |
| Eklenen kütüphaneler | Yok. Projede zaten kurulu olan `@react-native-async-storage/async-storage` ve `expo-status-bar` kullanıldı. |
| Değiştirilen dosyalar | Yeni: `context/ThemeContext.js`. Değişen: `constants/theme.js`, `components/UI.js`, `components/HedefGostergesi.js`, `components/RotaHaritasi.js`, `app/_layout.js`, `app/(main)/_layout.js`, `app/(auth)/giris.js`, `app/(auth)/kayit.js` ve `app/(main)` altındaki bütün ekranlar. |
| Eklenen fonksiyonların görevi | `ThemeProvider`: tema tercihini açılışta AsyncStorage'dan okur, değişince kaydeder. `useTheme()`: `{ dark, colors, ready, setDark }` döndürür. `TemaliStack` (`app/_layout.js`): tema yüklenene kadar bekler, durum çubuğunu ve ekran zeminini temaya göre ayarlar. `eksenler(COLORS)` (`sensorler.js`): sensör eksen renklerini temaya göre üretir. |
| Karşılaşılan sorunlar | 1) Renkler `StyleSheet.create` içinde dosya yüklenirken sabitlendiği için tema değişince güncellenmiyordu. 2) Bazı yerlerde `COLORS.white` hem buton yazısı hem de arka plan (avatar, ilerleme çubuğu, hedef halkası) olarak kullanılıyordu; koyu temada bu alanlar beyaz kalıyordu. 3) Föydeki koyu renkler (`primary`, `secondary`) koyu zeminde okunmuyordu. 4) Alt menüdeki küçük sekme etiketleri koyu zeminde düşük kontrastlıydı. |
| Uygulanan çözümler | 1) Renkler bileşen içinde `useTheme()` ile alınıp stil dizisine eklendi; StyleSheet'te yalnızca ölçüler kaldı. 2) Arka plan olarak kullanılan yerler `COLORS.surface` yapıldı; açık temada `surface` zaten beyaz olduğu için görünüm değişmedi. 3) Koyu palet, beyaz yazıyla ≥ 4,5:1 ve koyu zeminle ≥ 3:1 kontrast verecek şekilde hesaplanarak seçildi. 4) Koyu temada aktif sekme rengi `mediumBlue` yapıldı. |
| Öğrencinin yaptığı değişiklikler | [Doldurulacak] |
| Gerçek cihaz test sonuçları | [Doldurulacak – ör. "Android, Expo Go: tema geçişi anında uygulandı, uygulama kapatılıp açılınca tercih korundu."] |
| Öğrenilen kavramlar | React Context ile global durum yönetimi, AsyncStorage ile kalıcı tercih saklama, dinamik stil, renk kontrastı (WCAG 4,5:1 ve 3:1 ölçütleri). |

## Özellik 2 – Kişisel rekorlar ekranı

| Başlık | Öğrenci açıklaması |
| --- | --- |
| Geliştirilen özellik | En uzun süreli aktivite, en uzun mesafe, en yüksek günlük adım ve en uzun aktivite serisini gösteren ekran. |
| Kullanılan yapay zekâ aracı | Claude (Anthropic) |
| Kullanılan prompt | Özellik 1 ile aynı. |
| Eklenen kütüphaneler | Yok |
| Değiştirilen dosyalar | Yeni: `app/(main)/rekorlar.js`. Değişen: `app/(main)/_layout.js` (alt menüde gizli sekme), `app/(main)/dashboard.js` ("Kişisel Rekorlar" butonu), `constants/badges.js` (`enUzunSeri` dışa aktarıldı). |
| Eklenen fonksiyonların görevi | `enBuyuk(activities, field)`: bir alana göre en büyük aktiviteyi bulur. `enIyiGun(activities)`: aynı gündeki adımları toplayıp en iyi günü bulur. `kisiselRekorlar(activities)`: dört rekoru tek nesnede döndürür. `tarihYaz(date)`: `YYYY-AA-GG` biçimini `GG.AA.YYYY` biçimine çevirir. `RekorKart`: tek bir rekoru gösteren kart bileşeni. |
| Karşılaşılan sorunlar | Seri hesabının rozet sisteminde zaten bulunması; aynı mantığı ikinci kez yazmak tutarsızlığa yol açabilirdi. |
| Uygulanan çözümler | `badges.js` içindeki `enUzunSeri()` fonksiyonu dışa aktarılıp yeniden kullanıldı. Veriler `useActivities()` ile alındığı için ekran gerçek zamanlı güncellenir; Firestore veri modeli değiştirilmedi. |
| Öğrencinin yaptığı değişiklikler | [Doldurulacak] |
| Gerçek cihaz test sonuçları | [Doldurulacak – ör. "Yeni aktivite kaydedince rekorlar güncellendi; aktivite silinince değerler yeniden hesaplandı."] |
| Öğrenilen kavramlar | Dizi işlemleri (`reduce`), tarih bazlı gruplama, mevcut fonksiyonları yeniden kullanma, Expo Router'da `href: null` ile gizli sekme. |

## Temel uygulamada yapay zekâ ile bulunan hatalar

Yapay zekâya proje klasörü ve föy verilerek kod föyle karşılaştırıldı. Bulunan hatalar ve çözümleri:

| Sorun | Belirti | Çözüm |
| --- | --- | --- |
| `package.json` içinde `"main": "index.js"` | Expo Router ekranları yerine şablondaki `App.js` açılıyordu. | `"main": "expo-router/entry"` yapıldı. |
| `app/_lauyout.js` yazım hatası | Ana layout tanınmadığı için fontlar ve `AuthProvider` yüklenmiyordu. | Dosya `app/_layout.js` olarak oluşturuldu, eski dosya silindi. |
| `AuthContext.js` içinde iç içe `useEffect` | Hook kuralı ihlali, uygulama çöküyordu. | İkinci `useEffect` ayrı bir blok olarak dışarı taşındı. |
| `basarilariKontrolEt` bileşen dışında | `user` ve `profile` tanımsız olduğu için rozet ve bildirimler çalışmıyordu (hata `try/catch` ile gizleniyordu). | Fonksiyon `Aktivite` bileşeninin içine taşındı. |
| Eksik paketler | `expo-location` vb. `package.json`'da vardı ama kurulu değildi; `expo-doctor` hata veriyordu. | `npm install` çalıştırıldı. |
| `ERESOLVE` bağımlılık çakışması | `react-dom@19.3.1`, `react@19.3.1` istiyordu; projede `19.3.0` vardı. | `react-dom` yalnızca web için kullanıldığından `npm install --legacy-peer-deps` ile kuruldu. |
| Font paketleri eksik | Föydeki komutta paket adı PDF'ten kopyalanırken bozulmuştu (`expo-googlefonts`). | `npx expo install @expo-google-fonts/marck-script @expo-google-fonts/andika` |

## Gerçek cihaz testinde sensörler

Uygulama kendi Android cihazımda Expo Go ile test edildi.

- **Pedometer (adım sayacı):** Cihazdan adım verisi alınamadı. Expo Go'nun Android'de Pedometer erişimini kısıtladığı bilinmektedir (föyün "Kalan teknik sınırlamalar" bölümünde de belirtilmiştir). Bu nedenle aktivitelerde föyde öngörülen **manuel adım girişi** kullanıldı.
- **Accelerometer ve Gyroscope:** Sensörler ekranından cihazımda veri alınamadı.
- Sensörler ekranının kodu (`app/(main)/sensorler.js`) föydeki adımlara uygun olarak eksiksiz uygulanmıştır: sensörün desteklenip desteklenmediği kontrol edilir, izin istenir, 200 ms aralıkla veri alınır ve son 40 ölçüm grafikte gösterilir. Ekrandan çıkıldığında veya uygulama arka plana geçtiğinde dinleme durdurulur.
- Durum ders hocasına önceden bildirilmiştir.

## Yapay zekâ çıktısı nasıl doğrulandı?

- Değiştirilen her dosya bir JavaScript/JSX ayrıştırıcısından (Babel) geçirilerek sözdizimi hatası olmadığı kontrol edildi.
- Kapsam analiziyle tanımsız değişken veya bileşen dışında çağrılan Hook kalmadığı doğrulandı.
- Koyu palet renklerinin kontrast oranları hesaplanarak kontrol edildi.
- `npx expo-doctor` ile proje yapılandırması doğrulandı (20/20).
- Telefonda giriş, manuel adımlı aktivite kaydı, rozet kazanma (İlk Adım), profil ayarları ve karanlık mod test edildi. Sensör sonuçları için yukarıdaki bölüme bakınız.
