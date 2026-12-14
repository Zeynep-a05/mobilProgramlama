import { Stack, Redirect } from 'expo-router';

import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Yukleniyor } from '../../components/UI';
import { FONTS } from '../../constants/theme';

// Sekme çubuğunda yer almayan detay sayfaları (istatistik, sensörler,
// kişisel rekorlar) bu Stack içinde, sekmelerin üstünde açılır.
// Üst başlıktaki geri oku kullanıcıyı geldiği sekmeye döndürür.
export default function DetayLayout() {
  const { colors: COLORS } = useTheme();
  const { user, loading, registering } = useAuth();

  if (loading || registering) {
    return <Yukleniyor />;
  }

  if (!user) {
    return <Redirect href="/giris" />;
  }

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.lavender,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontFamily: FONTS.title,
          fontSize: 26,
        },
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      <Stack.Screen
        name="istatistik"
        options={{ title: 'İstatistikler' }}
      />

      <Stack.Screen
        name="sensorler"
        options={{ title: 'Sensörler' }}
      />

      <Stack.Screen
        name="rekorlar"
        options={{ title: 'Kişisel Rekorlar' }}
      />
    </Stack>
  );
}
