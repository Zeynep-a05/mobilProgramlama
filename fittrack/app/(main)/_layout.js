import { Tabs, Redirect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../../context/AuthContext';
import { Yukleniyor } from '../../components/UI';
import { FONTS } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

const icons = {
  dashboard: 'home-outline',
  aktivite: 'walk-outline',
  gecmis: 'time-outline',
  rozetler: 'trophy-outline',
  profil: 'person-outline',
};

export default function MainLayout() {
  const { colors: COLORS, dark } = useTheme();
  const { user, loading, registering } = useAuth();

  if (loading || registering) {
    return <Yukleniyor />;
  }

  if (!user) {
    return <Redirect href="/giris" />;
  }

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: COLORS.lavender,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontFamily: FONTS.title,
          fontSize: 28,
        },
        // Koyu zeminde küçük etiketlerin okunması için daha açık mavi
        tabBarActiveTintColor: dark
          ? COLORS.mediumBlue
          : COLORS.secondary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
        },
        sceneStyle: {
          backgroundColor: COLORS.background,
        },
        tabBarLabelStyle: {
          fontFamily: FONTS.regular,
          fontSize: 10,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={icons[route.name] || 'pulse-outline'}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tabs.Screen
        name="dashboard"
        options={{ title: 'Ana Sayfa' }}
      />

      <Tabs.Screen
        name="aktivite"
        options={{ title: 'Aktivite' }}
      />

      <Tabs.Screen
        name="gecmis"
        options={{ title: 'Geçmiş' }}
      />

      <Tabs.Screen
        name="rozetler"
        options={{ title: 'Rozetler' }}
      />

      <Tabs.Screen
        name="profil"
        options={{ title: 'Profil' }}
      />

      <Tabs.Screen
        name="sensorler"
        options={{
          title: 'Sensörler',
          href: null,
        }}
      />

      <Tabs.Screen
        name="rekorlar"
        options={{
          title: 'Kişisel Rekorlar',
          href: null,
        }}
      />

      <Tabs.Screen
        name="istatistik"
        options={{
          title: 'İstatistikler',
          href: null,
        }}
      />
    </Tabs>
  );
}
