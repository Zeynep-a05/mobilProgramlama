import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { FONTS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

// Renkler temadan gelir; StyleSheet yalnızca renk dışı ölçüleri tutar.

export function Yazi({ children, bold, style, ...props }) {
  const { colors: COLORS } = useTheme();

  return (
    <Text
      {...props}
      style={[
        styles.yazi,
        { color: COLORS.text },
        bold && { fontFamily: FONTS.bold },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Baslik({ children, style }) {
  const { colors: COLORS } = useTheme();

  return (
    <Text
      style={[
        styles.baslik,
        { color: COLORS.primary },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Buton({
  baslik,
  onPress,
  renk,
  metinRengi,
  disabled = false,
}) {
  const { colors: COLORS } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.buton,
        { backgroundColor: renk ?? COLORS.secondary },
        { opacity: disabled ? 0.5 : pressed ? 0.8 : 1 },
      ]}
    >
      <Yazi
        bold
        style={{ color: metinRengi ?? COLORS.white }}
      >
        {baslik}
      </Yazi>
    </Pressable>
  );
}

export function Alan({ etiket, style, ...props }) {
  const { colors: COLORS, dark } = useTheme();

  return (
    <View style={{ gap: 5 }}>
      {etiket && <Yazi bold>{etiket}</Yazi>}

      <TextInput
        accessibilityLabel={etiket}
        placeholderTextColor={COLORS.muted}
        keyboardAppearance={dark ? 'dark' : 'light'}
        {...props}
        style={[
          styles.input,
          {
            backgroundColor: COLORS.surface,
            borderColor: COLORS.border,
            color: COLORS.text,
          },
          style,
        ]}
      />
    </View>
  );
}

export function Kart({ children, style }) {
  const { colors: COLORS } = useTheme();

  return (
    <View
      style={[
        styles.kart,
        {
          backgroundColor: COLORS.surface,
          shadowColor: COLORS.text,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function Sayfa({ children, style }) {
  const { colors: COLORS } = useTheme();

  return (
    <ScrollView
      style={[
        styles.sayfa,
        { backgroundColor: COLORS.background },
      ]}
      contentContainerStyle={[styles.icerik, style]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

export function Yukleniyor() {
  const { colors: COLORS } = useTheme();

  return (
    <View
      style={[
        styles.orta,
        { backgroundColor: COLORS.background },
      ]}
    >
      <ActivityIndicator
        size="large"
        color={COLORS.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  yazi: {
    fontFamily: FONTS.regular,
    fontSize: 15,
  },
  baslik: {
    fontFamily: FONTS.title,
    fontSize: 38,
  },
  buton: {
    minHeight: 48,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    minHeight: 48,
    padding: 13,
    borderWidth: 1,
    borderRadius: 12,
    fontFamily: FONTS.regular,
    fontSize: 16,
  },
  kart: {
    borderRadius: 20,
    padding: 17,
    gap: 10,
    elevation: 2,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  sayfa: {
    flex: 1,
  },
  icerik: {
    padding: 18,
    paddingBottom: 35,
    gap: 14,
  },
  orta: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
