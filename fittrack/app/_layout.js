import { Stack } from 'expo-router';
import { Text } from 'react-native';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';

import {
  MarckScript_400Regular,
} from '@expo-google-fonts/marck-script';

import {
  Andika_400Regular,
  Andika_700Bold,
} from '@expo-google-fonts/andika';

import { AuthProvider } from '../context/AuthContext';
import {
  ThemeProvider,
  useTheme,
} from '../context/ThemeContext';
import { Yukleniyor } from '../components/UI';

// Tema tercihi yüklenene kadar bekler, sonra
// durum çubuğunu ve ekran zeminini temaya göre ayarlar.
function TemaliStack() {
  const { dark, colors, ready } = useTheme();

  if (!ready) {
    return <Yukleniyor />;
  }

  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
        <Stack.Screen name="(detay)" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    MarckScript_400Regular,
    Andika_400Regular,
    Andika_700Bold,
  });

  if (error) {
    return <Text>Fontlar yüklenemedi.</Text>;
  }

  if (!fontsLoaded) {
    return <Yukleniyor />;
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <TemaliStack />
      </AuthProvider>
    </ThemeProvider>
  );
}
