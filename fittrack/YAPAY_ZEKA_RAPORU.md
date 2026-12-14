# FitTrack – Yapay Zekâ Kullanım Raporu

## Özellik 1 – Karanlık mod

| Başlık | Öğrenci açıklaması |
| --- | --- |
| Geliştirilen özellik | Açık / koyu tema geçişi; tercih AsyncStorage'da saklanır. |
| Kullanılan yapay zekâ aracı | Claude (Anthropic) |
| Kullanılan prompt | "Eksik bir şey kaldı mı yapmadığımız" sorusuna gelen önerilerden karanlık mod ve kişisel rekorlar seçildi, ardından "olur ikisini ekleyelim" denildi. Yapay zekâya proje klasörü ve laboratuvar föyü verildi. |
| Eklenen kütüphaneler | Yok. Projede zaten kurulu olan `@react-native-async-storage/async-storage` ve `expo-status-bar` kullanıldı. |
| Değiştirilen dosyalar | Yeni: `context/ThemeContext.js`. Değişen: `constants/theme.js`, `components/UI.js`, `components/HedefGostergesi.js`, `components/RotaHaritasi.js`, `app/_layout.js`, `app/(main)/_layout.js`, `app/(auth)/giris.js`, `app/(auth)/kayit.js` ve `app/(main)`, `app/(detay)` altındaki bütün ekranlar. |
| Eklenen fonksiyonların görevi | `ThemeProvider`: tema tercihini açılışta AsyncStorage'dan okur, değişince kaydeder. `useTheme()`: `{ dark, colors, ready, setDark }` döndürür. `TemaliStack` (`app/_layout.js`): tema yüklenene kadar bekler, durum çubuğunu ve ekran zeminini temaya göre ayarlar. `eksenler(COLORS)` (`sensorler.js`): sensör eksen renklerini temaya göre üretir. |
| Karşılaşılan sorunlar | 1) Renkler `StyleSheet.create` içinde dosya yüklenirken sabitlendiği için tema değişince güncellenmiyordu. 2) Bazı yerlerde `COLORS.white` hem buton yazısı hem de arka plan (avatar, ilerleme çubuğu, hedef halkası) olarak kullanılıyordu; koyu temada bu alanlar beyaz kalıyordu. 3) Föydeki koyu renkler (`primary`, `secondary`) koyu zeminde okunmuyordu. 4) Alt menüdeki küçük sekme etiketleri koyu zeminde düşük kontrastlıydı. |
| Uygulanan çözümler | 1) Renkler bileşen içinde `useTheme()` ile alınıp stil dizisine eklendi; StyleSheet'te yalnızca ölçüler kaldı. 2) Arka plan olarak kullanılan yerler `COLORS.surface` yapıldı; açık temada `surface` zaten beyaz olduğu için görünüm değişmedi. 3) Koyu palet, beyaz yazıyla ≥ 4,5:1 ve koyu zeminle ≥ 3:1 kontrast verecek şekilde hesaplanarak seçildi. 4) Koyu temada aktif sekme rengi `mediumBlue` yapıldı. |
| Öğrencinin yaptığı değişiklikler | Ek özellik olarak karanlık modu seçtim. Kod değişikliklerini yapay zekâ yaptı; ben uygulamayı telefonumda çalıştırıp ekranları koyu temada kontrol ettim, ekran görüntülerini aldım ve değişiklikleri GitHub'a gönderdim. |
| Gerçek cihaz test sonuçları | Android, Expo Go: Profil ekranındaki "Karanlık mod" anahtarıyla tema anında değişti. Ana Sayfa, Aktivite, Rozetler, Profil, Sensörler ve Kişisel Rekorlar ekranları koyu temada okunabilir göründü; harita ve alt menü de temaya uydu. Uygulama kapatılıp yeniden açıldığında koyu tema korundu (tercih AsyncStorage’dan geri yüklendi). |
| Öğrenilen kavramlar | React Context ile global durum yönetimi, AsyncStorage ile kalıcı tercih saklama, dinamik stil, renk kontrastı (WCAG 4,5:1 ve 3:1 ölçütleri). |

## Özellik 2 – Kişisel rekorlar ekranı

| Başlık | Öğrenci açıklaması |
| --- | --- |
| Geliştirilen özellik | En uzun süreli aktivite, en uzun mesafe, en yüksek günlük adım ve en uzun aktivite serisini gösteren ekran. |
| Kullanılan yapay zekâ aracı | Claude (Anthropic) |
| Kullanılan prompt | Özellik 1 ile aynı. |
| Eklenen kütüphaneler | Yok |
| Değiştirilen dosyalar | Yeni: `app/(detay)/rekorlar.js`, `app/(detay)/_layout.js` (detay sayfaları için Stack). Değişen: `app/(main)/dashboard.js` ("Kişisel Rekorlar" butonu), `app/_layout.js`, `constants/badges.js` (`enUzunSeri` dışa aktarıldı). |
| Eklenen fonksiyonların görevi | `enBuyuk(activities, field)`: bir alana göre en büyük aktiviteyi bulur. `enIyiGun(activities)`: aynı gündeki adımları toplayıp en iyi günü bulur. `kisiselRekorlar(activities)`: dört rekoru tek nesnede döndürür. `tarihYaz(date)`: `YYYY-AA-GG` biçimini `GG.AA.YYYY` biçimine çevirir. `RekorKart`: tek bir rekoru gösteren kart bileşeni. |
| Karşılaşılan sorunlar | Seri hesabının rozet sisteminde zaten bulunması; aynı mantığı ikinci kez yazmak tutarsızlığa yol açabilirdi. |
| Uygulanan çözümler | `badges.js` içindeki `enUzunSeri()` fonksiyonu dışa aktarılıp yeniden kullanıldı. Veriler `useActivities()` ile alındığı için ekran gerçek zamanlı güncellenir; Firestore veri modeli değiştirilmedi. |
| Öğrencinin yaptığı değişiklikler | Ekranın ilk sürümde açılmadığını, butona basınca Ana Sayfa'ya geri döndüğünü fark edip bildirdim. Yapay zekânın eklediği geçici logları çalıştırıp terminal çıktısını paylaştım; böylece hatanın sebebi bulundu. Eski ekran dosyalarını `git rm` ile kaldırdım ve yeni yapıyı telefonda test ettim. |
| Gerçek cihaz test sonuçları | Android, Expo Go: Ekran Ana Sayfa'daki "Kişisel Rekorlar" butonuyla açıldı, üst başlıktaki geri okuyla geri dönüldü. Kayıtlı aktiviteye göre en uzun süre 01:10:00, en uzun mesafe 2,00 km, en yüksek günlük adım 3.000 ve en uzun seri 1 gün olarak doğru gösterildi. |
| Öğrenilen kavramlar | Dizi işlemleri (`reduce`), tarih bazlı gruplama, mevcut fonksiyonları yeniden kullanma, Expo Router'da Stack ile detay sayfası ve `router.push`; terminal loglarıyla hata ayıklama. |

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
| Gizli sekmeler açılmıyordu (İstatistik, Sensörler, Kişisel Rekorlar) | Butona basınca kısa bir yükleme sonrası Ana Sayfa'ya geri dönülüyordu. Terminal logları hedef ekranın hiç açılmadığını, her seferinde Ana Sayfa'nın yeniden kurulduğunu gösterdi; Expo Router SDK 58'de sekme çubuğunda gizlenen (`href: null`) ekranlara gidiş bu projede çalışmadı. | Bu üç ekran sekmelerden çıkarılıp `app/(detay)/` grubunda bir Stack'e taşındı; Ana Sayfa'dan `router.push` ile üstte, geri oklu sayfa olarak açılıyorlar. |
| Aktivite başlatılamıyordu | "Aktivite Başlat"a basınca kronometre ve GPS başlamıyordu. Android'de izin penceresi açılınca uygulama kısa süre `background` durumuna geçiyor; arka plana geçince aktiviteyi duraklatan kod başlamakta olan aktiviteyi iptal ediyordu. Ayrıca Expo Go'da cevap vermeyen bir Pedometer izni başlatmayı bekletebilirdi. | `hooks/useWorkout.js`: arka plan kontrolü yalnızca çalışan aktiviteyi duraklatacak şekilde değiştirildi; izin isteklerine zaman aşımı (`zamanAsimi`) eklendi. Sonrasında kronometre, GPS ve rota çizimi cihazda çalıştı. |
| Test bildirimi "Bildirim oluşturulamadı" hatası veriyordu | Hata mesajı ekrana yazdırılınca sebep görüldü: Android bildirim kanalı oluşturulurken (`setNotificationChannelAsync`) Expo Go içinde `NullPointerException` oluşuyordu ve bu hata bildirimin kendisini de engelliyordu. | `services/notificationService.js`: kanal oluşturma hatası yakalanıp loglanıyor; kanal oluşturulamazsa bildirimler Android'in varsayılan kanalıyla gönderiliyor. Sonrasında test bildirimi cihazda başarıyla alındı. Ayrıca `profil.js` içindeki hata uyarısı artık hatanın asıl metnini gösteriyor. |

## Gerçek cihaz testinde sensörler

Uygulama kendi Android cihazımda Expo Go ile test edildi.

- **Accelerometer:** Çalışıyor. Telefon masadayken Z ekseni yaklaşık 0,9 g, vektör büyüklüğü yaklaşık 1 g (yerçekimi) ölçüldü; gerçek zamanlı grafik akıyor.
- **Gyroscope:** Çalışıyor; telefon döndürüldüğünde değerler ve grafik değişti.
- **Pedometer (adım sayacı):** Cihazımda adım sayılamadı. Expo Go'nun Android'de Pedometer erişimini kısıtladığı bilinmektedir (föyün "Kalan teknik sınırlamalar" bölümünde de belirtilmiştir). Bu nedenle föyde öngörülen **manuel aktivite girişi** kullanıldı; test aktiviteleri manuel olarak girildi.
- **Yerel bildirimler:** Düzeltmeden sonra çalışıyor; Profil ekranındaki "Test Bildirimi Gönder" ile 5 saniye sonra "FitTrack – Bildirim sistemi başarıyla çalışıyor." bildirimi alındı.
- **GPS ve kronometre:** Düzeltmeden sonra çalışıyor; aktivite başlatıldı, kronometre saydı, harita üzerinde rota çizildi, mesafe ve ortalama hız hesaplandı.
- İlk testlerde sensör ekranından veri alınamamış gibi görünmesinin sebebi sensörler değil, aşağıda açıklanan navigasyon hatasıydı: ekran hiç açılamıyordu. Hata düzeltildikten sonra sensör verileri okundu.

## Yapay zekâ çıktısı nasıl doğrulandı?

- Değiştirilen her dosya bir JavaScript/JSX ayrıştırıcısından (Babel) geçirilerek sözdizimi hatası olmadığı kontrol edildi.
- Kapsam analiziyle tanımsız değişken veya bileşen dışında çağrılan Hook kalmadığı doğrulandı.
- Koyu palet renklerinin kontrast oranları hesaplanarak kontrol edildi.
- `npx expo-doctor` ile proje yapılandırması doğrulandı (20/20).
- Telefonda giriş, manuel adımlı aktivite kaydı, rozet kazanma (İlk Adım), profil ayarları ve karanlık mod test edildi. Kişisel rekorlar ve sensörler ekranları da açılarak test edildi. Sensör sonuçları için yukarıdaki bölüme bakınız.
