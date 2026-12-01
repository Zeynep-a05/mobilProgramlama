import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Linking,
  Share,
  ActivityIndicator,
} from 'react-native';
import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';
import MapView, { Marker } from 'react-native-maps';
import Buton from '../../components/Buton';
import {
  bildirimGetir,
  bildirimSil,
  bildirimGuncelle,
} from '../../utils/storage';

// YENİ (Görev 1): Seçilebilecek durumlar
const DURUMLAR = ['Beklemede', 'İşlemde', 'Çözüldü'];

// YENİ (Görev 1): Her durumun rengi
const DURUM_RENKLERI = {
  'Beklemede': '#B7791F',
  'İşlemde': '#2563EB',
  'Çözüldü': '#15803D',
};

export default function BildirimDetay() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [bildirim, setBildirim] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);

  useEffect(() => {
    let aktif = true;

    async function veriGetir() {
      try {
        const sonuc = await bildirimGetir(id);
        if (aktif) setBildirim(sonuc);
      } catch (hata) {
        if (aktif) Alert.alert('Bildirim okunamadı.');
      } finally {
        if (aktif) setYukleniyor(false);
      }
    }

    veriGetir();

    return () => {
      aktif = false;
    };
  }, [id]);

  // Google Maps bağlantısını oluştur (haritadaAc ve paylas kullanıyor)
  function haritaLinki() {
    const { latitude, longitude } = bildirim.konum;
    return (
      'https://www.google.com/maps/search/?api=1' +
      `&query=${latitude},${longitude}`
    );
  }

  // Harici harita uygulamasını aç
  async function haritadaAc() {
    try {
      await Linking.openURL(haritaLinki());
    } catch (hata) {
      Alert.alert('Hata', 'Harita açılamadı.');
    }
  }

  // YENİ (Görev 1): Durumu güncelle
  async function durumDegistir(yeniDurum) {
    if (yeniDurum === bildirim.durum) return;

    try {
      await bildirimGuncelle(id, { durum: yeniDurum });
      setBildirim({ ...bildirim, durum: yeniDurum });
    } catch (hata) {
      Alert.alert('Hata', 'Durum güncellenemedi.');
    }
  }

  // YENİ (Görev 3): Bildirimi paylaş
  async function paylas() {
    const mesaj =
      `📢 Akıllı Kampüs Bildirimi\n\n` +
      `Başlık: ${bildirim.baslik}\n` +
      `Kategori: ${bildirim.kategori}\n` +
      `Durum: ${bildirim.durum}\n` +
      `Açıklama: ${bildirim.aciklama}\n` +
      `Tarih: ${new Date(bildirim.tarih).toLocaleString('tr-TR')}\n` +
      (bildirim.adres ? `Adres: ${bildirim.adres}\n` : '') +
      `\n📍 Konum: ${haritaLinki()}`;

    try {
      await Share.share({
        message: mesaj,
        title: bildirim.baslik,
      });
    } catch (hata) {
      Alert.alert('Hata', 'Bildirim paylaşılamadı.');
    }
  }

  // Silme işlemi
  function sil() {
    Alert.alert(
      'Bildirimi Sil',
      'Bu bildirimi silmek istediğinize emin misiniz?',
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: async () => {
            try {
              await bildirimSil(id);
              router.back();
            } catch (hata) {
              Alert.alert(
                'Hata',
                'Bildirim silinemedi.'
              );
            }
          },
        },
      ]
    );
  }

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator
          size="large"
          color="#145C50"
        />
      </View>
    );
  }

  if (!bildirim) {
    return (
      <View style={styles.orta}>
        <Text>Bildirim bulunamadı.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: bildirim.fotograf }}
        style={styles.fotograf}
      />

      <View style={styles.kart}>
        <Text style={styles.baslik}>
          {bildirim.baslik}
        </Text>

        <Text style={styles.kategori}>
          {bildirim.kategori}
        </Text>

        <Text style={styles.aciklama}>
          {bildirim.aciklama}
        </Text>

        <Text>
          Tarih: {new Date(bildirim.tarih)
            .toLocaleString('tr-TR')}
        </Text>

        <Text
          style={[
            styles.durum,
            { color: DURUM_RENKLERI[bildirim.durum] || '#B7791F' },
          ]}
        >
          Durum: {bildirim.durum}
        </Text>
      </View>

      {/* YENİ (Görev 1): Durum seçimi */}
      <View style={styles.kart}>
        <Text style={styles.altBaslik}>
          🔄 Durumu güncelle
        </Text>

        <View style={styles.durumlar}>
          {DURUMLAR.map(item => {
            const secili = bildirim.durum === item;
            return (
              <Pressable
                key={item}
                onPress={() => durumDegistir(item)}
                style={[
                  styles.durumSecenek,
                  secili && {
                    backgroundColor: DURUM_RENKLERI[item],
                  },
                ]}
              >
                <Text
                  style={{
                    color: secili ? '#FFFFFF' : '#334155',
                    fontWeight: secili ? 'bold' : 'normal',
                  }}
                >
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.kart}>
        <Text style={styles.altBaslik}>
          📍 Konum bilgisi
        </Text>

        <Text>
          {bildirim.adres || 'Adres bulunamadı.'}
        </Text>

        <Text>
          Enlem: {bildirim.konum.latitude.toFixed(6)}
        </Text>

        <Text>
          Boylam: {bildirim.konum.longitude.toFixed(6)}
        </Text>
      </View>

      <MapView
        style={styles.harita}
        initialRegion={{
          latitude: bildirim.konum.latitude,
          longitude: bildirim.konum.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        }}
      >
        <Marker
          coordinate={bildirim.konum}
          title={bildirim.baslik}
          description={bildirim.kategori}
        />
      </MapView>

      <Buton
        baslik="Haritada Aç"
        onPress={haritadaAc}
      />

      {/* YENİ (Görev 3): Paylaş butonu */}
      <Buton
        baslik="📤 Paylaş"
        renk="#2563EB"
        onPress={paylas}
      />

      <Buton
        baslik="Bildirimi Sil"
        renk="#DC2626"
        onPress={sil}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  orta: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fotograf: {
    width: '100%',
    height: 230,
    borderRadius: 12,
  },
  kart: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    gap: 10,
  },
  baslik: {
    fontSize: 25,
    fontWeight: 'bold',
  },
  altBaslik: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  kategori: {
    color: '#145C50',
    fontWeight: 'bold',
  },
  aciklama: {
    fontSize: 16,
    lineHeight: 24,
  },
  durum: {
    fontWeight: 'bold',
  },
  durumlar: {
    flexDirection: 'row',
    gap: 8,
  },
  durumSecenek: {
    flex: 1,
    paddingVertical: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 20,
    alignItems: 'center',
  },
  harita: {
    width: '100%',
    height: 230,
    borderRadius: 12,
  },
});