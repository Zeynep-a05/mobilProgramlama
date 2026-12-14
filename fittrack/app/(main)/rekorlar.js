import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useActivities } from '../../hooks/useFitTrack';
import { enUzunSeri } from '../../constants/badges';

import {
  sureFormatla,
  sayiFormatla,
} from '../../utils/calculations';

import {
  Sayfa,
  Baslik,
  Yazi,
  Kart,
  Buton,
  Yukleniyor,
} from '../../components/UI';

import { useTheme } from '../../context/ThemeContext';

const TYPE_ICONS = {
  'Yürüyüş': '🚶',
  'Koşu': '🏃',
  'Bisiklet': '🚴',
};

// "2026-12-08" → "08.12.2026"
function tarihYaz(date) {
  if (!date) return '';
  const [y, m, d] = date.split('-');
  return `${d}.${m}.${y}`;
}

// Bir alana göre en büyük değere sahip aktiviteyi bulur.
function enBuyuk(activities, field) {
  return activities.reduce(
    (best, item) =>
      (item[field] || 0) > (best?.[field] || 0)
        ? item
        : best,
    null
  );
}

// Aynı gündeki aktivitelerin adımlarını toplayıp
// en çok adım atılan günü bulur.
function enIyiGun(activities) {
  const days = {};

  for (const item of activities) {
    if (!item.date) continue;
    days[item.date] =
      (days[item.date] || 0) + (item.steps || 0);
  }

  let best = null;

  for (const [date, steps] of Object.entries(days)) {
    if (steps > 0 && (!best || steps > best.steps)) {
      best = { date, steps };
    }
  }

  return best;
}

function kisiselRekorlar(activities) {
  return {
    longestDuration: enBuyuk(activities, 'duration'),
    longestDistance: enBuyuk(activities, 'distance'),
    bestDay: enIyiGun(activities),
    streak: enUzunSeri(activities),
  };
}

function RekorKart({
  icon,
  title,
  value,
  detail,
  color,
}) {
  const { colors: COLORS } = useTheme();

  return (
    <Kart style={{ backgroundColor: color }}>
      <View style={styles.header}>
        <Ionicons
          name={icon}
          size={26}
          color={COLORS.accent}
        />
        <Yazi bold>{title}</Yazi>
      </View>

      <Yazi bold style={styles.value}>
        {value}
      </Yazi>

      {detail ? <Yazi>{detail}</Yazi> : null}
    </Kart>
  );
}

function aktiviteDetayi(item) {
  if (!item) return null;

  return `${TYPE_ICONS[item.type] || ''} ${item.type} · ${
    tarihYaz(item.date)
  }`;
}

export default function Rekorlar() {
  const { colors: COLORS } = useTheme();
  const router = useRouter();

  const {
    data: activities,
    loading,
    error,
  } = useActivities();

  if (loading) return <Yukleniyor />;

  const records = kisiselRekorlar(activities);

  const {
    longestDuration,
    longestDistance,
    bestDay,
    streak,
  } = records;

  return (
    <Sayfa>
      <Baslik>Kişisel rekorlarım</Baslik>

      <Yazi>
        Kaydettiğin aktivitelerden hesaplanan
        en iyi sonuçların.
      </Yazi>

      {error && (
        <Yazi style={{ color: COLORS.danger }}>
          Aktivite kayıtları yüklenemedi.
        </Yazi>
      )}

      {activities.length === 0 ? (
        <Kart>
          <Yazi>
            Henüz aktivite kaydın yok. İlk
            aktiviteni kaydettiğinde rekorların
            burada görünecek.
          </Yazi>

          <Buton
            baslik="Aktivite Başlat"
            onPress={() => router.navigate('/aktivite')}
          />
        </Kart>
      ) : (
        <>
          <RekorKart
            icon="time-outline"
            title="En uzun süreli aktivite"
            value={sureFormatla(
              longestDuration?.duration || 0
            )}
            detail={aktiviteDetayi(longestDuration)}
            color={COLORS.lavender}
          />

          <RekorKart
            icon="navigate-outline"
            title="En uzun mesafe"
            value={
              longestDistance
                ? `${Number(
                    longestDistance.distance
                  ).toFixed(2)} km`
                : '—'
            }
            detail={aktiviteDetayi(longestDistance)}
            color={COLORS.blue}
          />

          <RekorKart
            icon="footsteps-outline"
            title="En yüksek günlük adım"
            value={
              bestDay
                ? `${sayiFormatla(bestDay.steps)} adım`
                : '—'
            }
            detail={
              bestDay
                ? tarihYaz(bestDay.date)
                : 'Adım içeren bir aktivite yok.'
            }
            color={COLORS.peach}
          />

          <RekorKart
            icon="flame-outline"
            title="En uzun aktivite serisi"
            value={`${streak} gün`}
            detail="Art arda aktivite kaydedilen gün sayısı"
            color={COLORS.rose}
          />

          <Yazi style={{ color: COLORS.muted }}>
            Toplam {activities.length} aktivite
            değerlendirildi.
          </Yazi>
        </>
      )}

      <Buton
        baslik="Ana Sayfaya Dön"
        renk={COLORS.lavender}
        metinRengi={COLORS.text}
        onPress={() => router.navigate('/dashboard')}
      />
    </Sayfa>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  value: {
    fontSize: 28,
  },
});
