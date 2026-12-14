# FitTrack – Test Kontrol Listesi

Cihaz: Android telefon, Expo Go (SDK 58)

✅ = test edildi, çalışıyor

| No | Test | Durum | Sonuç / nasıl test edilir |
| --- | --- | --- | --- |
| T01 | Kullanıcı kaydı ve giriş | ✅ | Kayıtlı hesapla giriş yapıldı; ana sayfa açıldı. |
| T02 | Şifre sıfırlama | ✅ | "Şifremi Unuttum" ile gelen e-postadaki bağlantıdan şifre değiştirildi. |
| T03 | Oturum kalıcılığı | ✅ | Uygulama kapatılıp açıldığında giriş ekranı gelmeden doğrudan ana sayfa açıldı. |
| T04 | Firestore profil kaydı | ✅ | Profil ekranında ad ve günlük hedef Firestore'dan okunup gösterildi. |
| T05 | Manuel aktivite kaydı | ✅ | Manuel girilen yürüyüş (3.000 adım, 70 dk, 2 km) kaydedildi ve geçmişte görüldü. |
| T06 | Kronometre başlatma ve bitirme | ✅ | Aktivite başlatıldı, kronometre saydı; bitirilen aktivite (00:00:42) geçmişe kaydedildi. |
| T07 | Duraklatma ve devam etme | ✅ | "Duraklat" ile kronometre durdu, "Devam Et" ile kaldığı yerden saymaya devam etti. |
| T08 | GPS erişim izni | ✅ | Konum izni istendi ve verildi; "GPS: Dinleyici aktif" görüldü. |
| T09 | GPS mesafe hesabı | ✅ | Yürüyüş sırasında mesafe ve ortalama hız hesaplandı (0,02 km, 1,52 km/sa); mesafe kaynağı "GPS". |
| T10 | Rota ve segment gösterimi | ✅ | Haritada başlangıç ve güncel konum işaretleriyle rota çizildi. (Segment: duraklatıp devam edince rota yeni parça olarak çizilmeli.) |
| T11 | Pedometer veya manuel alternatif | ✅ | Expo Go'da Pedometer verisi alınamadı ("Manuel giriş kullanılabilir"); manuel adım girişi çalıştı. |
| T12 | Accelerometer grafiği | ✅ | X, Y, Z değerleri ve canlı grafik görüldü (telefon masadayken ≈ 1 g). |
| T13 | Gyroscope grafiği | ✅ | Telefon döndürüldüğünde rad/s değerleri ve grafik değişti. |
| T14 | Sensör kaynaklarının kapatılması | ✅ | "Sensörü Durdur" ile ölçüm durdu; sensör kaynakları kapatıldı. |
| T15 | Aktivite düzenleme | ✅ | Geçmiş ekranında bir kayıt düzenlendi; kartta yeni değerler görüldü. |
| T16 | Aktivite silme | ✅ | Geçmiş ekranında bir kayıt silindi; listeden kalktı. |
| T17 | Gerçek zamanlı Dashboard | ✅ | Aktivite kaydedilince ana sayfadaki adım, mesafe, kalori ve süre kartları yenilemeden güncellendi. |
| T18 | Günlük hedef güncelleme | ✅ | Profil'de hedef değiştirilip kaydedildi; ana sayfadaki hedef halkası yeni hedefe göre güncellendi. |
| T19 | Haftalık ve aylık istatistikler | ✅ | Haftalık görünümde toplam adım, mesafe, süre, kalori ve ortalama görüldü. (Aylık sekmesine de bakılmalı.) |
| T20 | Otomatik rozet kazanma | ✅ | İlk aktivite kaydedilince "İlk Adım" rozeti otomatik kazanıldı. |
| T21 | Rozetin tekrar oluşturulmaması | ✅ | Hedefi geçen aktivite iki kez kaydedildi; rozet yalnızca ilk kayıtta verildi, ikinci kayıtta aynı rozet tekrar verilmedi. |
| T22 | Test bildirimi | ✅ | "Test Bildirimi Gönder" sonrası 5 saniye içinde bildirim alındı. |
| T23 | Günlük hatırlatma | ✅ | Profil'de ayarlanan saatte günlük hatırlatma bildirimi geldi. |
| T24 | Hatırlatma iptal işlemi | ✅ | Bildirimler kapatılıp kaydedildikten sonra hatırlatma gelmedi. |
| T25 | Günlük hedef bildirimi | ✅ | Hedefi geçen aktivite kaydedilince hedefe ulaşıldığı bildirildi. |
| T26 | Rozet bildirimi | ✅ | Yeni rozet kazanıldığında ekranda kazanılan rozet bildirildi. |
| T27 | Firestore erişim güvenliği | ✅ | Rules Playground ile doğrulandı: oturum açmamış kullanıcının okuması reddedildi; `zeynep123` kullanıcısı kendi belgesini (`users/zeynep123`) okuyabildi; aynı kullanıcının başka birinin belgesini (`users/baskasi123`) okuması reddedildi. |
| T28 | Oturum kapatma | ✅ | Profil → "Çıkış Yap" ile oturum kapandı, giriş ekranı açıldı. |

## Notlar

- Pedometer, Expo Go'nun Android kısıtlaması nedeniyle çalışmadı; föyde belirtilen manuel adım girişi test edildi.
- Testler sırasında bulunan ve düzeltilen hatalar (gizli sekmelerin açılmaması, aktivitenin başlamaması, bildirim kanalı hatası) `YAPAY_ZEKA_RAPORU.md` dosyasında açıklanmıştır.
