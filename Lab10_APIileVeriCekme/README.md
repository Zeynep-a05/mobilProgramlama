# Lab 10 – React Native ile API Tabanlı E-Ticaret Uygulaması

Mobil Programlama dersi 10. laboratuvar çalışması. Uygulama, [DummyJSON Products API](https://dummyjson.com/docs/products)'sinden gerçek ürün verilerini çeken, ürün detaylarını gösteren ve sepet işlemlerini yöneten üç ekranlı bir React Native (Expo) uygulamasıdır.

## Kullanılan teknolojiler

- **React Native + Expo** (SDK 58), Expo Go ile çalıştırıldı
- **Expo Router**: dosya tabanlı yönlendirme ve dinamik rota (`/urun/[id]`)
- **React Hook'ları**: `useState`, `useEffect`, `useContext` ve özel Hook `useSepet`
- **Context API**: ekranlar arasında ortak sepet durumu
- **fetch + async/await**: REST API'den veri çekme
- **JavaScript** (TypeScript kullanılmadı, tüm dosyalar `.js` uzantılı)

## Ekranlar ve özellikler

### 1. Ürün listesi (`app/index.js`)
- API'den 20 ürün çekilir ve `FlatList` ile listelenir.
- Her ürün, yeniden kullanılabilir `UrunKarti` bileşeniyle gösterilir (resim, ad, fiyat, puan).
- Yükleme sırasında `ActivityIndicator`, hata durumunda hata mesajı ve **Tekrar Dene** butonu gösterilir (koşullu render).
- Sağ üstteki **Sepetim (n)** butonu, Context'ten gelen toplam ürün adedini anlık gösterir.
- **Ürün arama:** Arama kutusuna yazılan ifadeye göre `products/search?q=` uç noktasından sonuç getirilir. Her tuş vuruşunda istek atılmaması için 500 ms'lik *debounce* uygulandı (`setTimeout` + `clearTimeout`). Kutu boşaltıldığında normal liste geri gelir.

### 2. Ürün detayı (`app/urun/[id].js`)
- Seçilen ürünün `id` değeri `useLocalSearchParams` ile rotadan okunur ve yalnızca o ürün API'den çekilir.
- Ekran başlığı, `Stack.Screen` ile ürünün adına göre güncellenir. `Stack.Screen` ve içerik bir **Fragment** (`<>...</>`) içinde döndürülür.
- Kategori, puan ve açıklama gösterilir.
- **İndirimli fiyat:** API'deki `discountPercentage` alanıyla `fiyat × (1 − indirim / 100)` formülüyle hesaplanır. Eski fiyat üstü çizili, indirim oranı ve yeni fiyat ayrı ayrı gösterilir. (Sepet toplamı föyde istendiği gibi normal fiyat üzerinden hesaplanır.)
- Effect'in temizleme fonksiyonu, ekrandan çıkıldıktan sonra geç gelen yanıtın state'e yazılmasını engeller.

### 3. Sepet (`app/sepet.js`)
- Sepetteki ürünler; resim, fiyat ve adet bilgisiyle listelenir.
- `+` / `−` butonlarıyla adet değiştirilebilir (adet 1'in altına düşmez), **Ürünü Sil** ile ürün kaldırılır.
- Toplam ürün adedi ve toplam tutar `reduce` ile hesaplanır.
- Sepet boşken "Sepetiniz boş." mesajı gösterilir.
- **Alışverişe Devam Et** butonu `router.dismissTo('/')` ile mevcut ana sayfaya geri döner. (`router.navigate` Expo Router'ın güncel sürümünde ana sayfanın yeni bir kopyasını yığına eklediği için `dismissTo` tercih edildi.)

## Sepet yönetimi (Context API)

`context/SepetContext.js` içindeki `SepetProvider`, `app/_layout.js`'de tüm `Stack`'i sarar. Böylece detay ekranında `sepeteEkle(urun)` ile eklenen ürün, sepet ekranında ve ana sayfadaki butonda aynı state üzerinden görünür.

| İşlem | Kullanılan yapı |
|---|---|
| Sepete ekleme / aynı ürünün adedini artırma | `find`, `map`, spread (`...`) |
| Ürün silme | `filter` |
| Toplam tutar ve adet | `reduce` |
| Ortak veriye erişim | `createContext`, `useContext`, özel Hook `useSepet` |

State güncellemelerinde mevcut dizi değiştirilmez; her seferinde yeni dizi oluşturulur (immutability).

> Not: Sepet uygulamanın belleğinde tutulur; uygulama tamamen kapatıldığında sıfırlanır. Kalıcı depolama bu laboratuvarın kapsamında değildir.

## Klasör yapısı

```
app/
├── _layout.js        # Stack navigasyonu + SepetProvider
├── index.js          # Ürün listesi ve arama
├── sepet.js          # Sepet ekranı
└── urun/
    └── [id].js       # Dinamik ürün detay ekranı
components/
└── UrunKarti.js      # Yeniden kullanılabilir ürün kartı
context/
└── SepetContext.js   # Sepet state'i ve işlemleri
```

## Çalıştırma

```bash
npm install
npx expo start --go
```

Terminalde çıkan QR kod, telefondaki **Expo Go** uygulamasıyla okutulur. Bilgisayar ve telefon aynı ağda olmalıdır; olmuyorsa `npx expo start --go --tunnel` kullanılabilir.

## Yapılan test senaryoları

- Ürünlerin API'den yüklenmesi ve listelenmesi
- Ürün kartına tıklanınca doğru detay sayfasının açılması
- Sepete ekleme ve aynı ürün tekrar eklendiğinde adedin artması
- `+` / `−` ile adet ve toplam tutarın değişmesi
- Ürün silme ve boş sepet ekranı
- Alışverişe devam edildiğinde sepetin korunması
- İnternet kapalıyken hata mesajının ve **Tekrar Dene** butonunun görünmesi
- Arama: eşleşen sonuçlar, eşleşme olmayan arama ve aramanın temizlenmesi
