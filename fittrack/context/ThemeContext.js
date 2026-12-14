import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

import {
  LIGHT_COLORS,
  DARK_COLORS,
} from '../constants/theme';

const STORAGE_KEY = 'fittrack_theme';

// Provider dışında kullanılırsa (örneğin fontlar yüklenirken)
// açık tema varsayılan olarak döner.
const ThemeContext = createContext({
  dark: false,
  colors: LIGHT_COLORS,
  ready: true,
  setDark: () => {},
});

export function ThemeProvider({ children }) {
  const [dark, setDarkState] = useState(false);
  const [ready, setReady] = useState(false);

  // Kaydedilmiş tema tercihini uygulama açılışında oku.
  useEffect(() => {
    let active = true;

    AsyncStorage.getItem(STORAGE_KEY)
      .then(value => {
        if (active && value === 'dark') {
          setDarkState(true);
        }
      })
      .catch(error => {
        console.log('Tema okunamadı:', error.message);
      })
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Tema değiştiğinde ekranı hemen güncelle, tercihi cihaza kaydet.
  const setDark = useCallback(async value => {
    setDarkState(value);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        value ? 'dark' : 'light'
      );
    } catch (error) {
      console.log('Tema kaydedilemedi:', error.message);
    }
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        dark,
        colors: dark ? DARK_COLORS : LIGHT_COLORS,
        ready,
        setDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
