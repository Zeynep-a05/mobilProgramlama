// Açık tema: föydeki orijinal renk paleti
export const LIGHT_COLORS = {
  primary: '#505C83',
  secondary: '#41639B',
  accent: '#A84D69',

  lavender: '#EBEDF5',
  blue: '#E8EFF9',
  rose: '#F9E9EE',
  peach: '#FFF0E9',

  mediumBlue: '#7693C5',
  mediumRose: '#D68B9F',
  mediumPeach: '#F8C4B5',

  background: '#F9F7F8',
  surface: '#FFFFFF',

  text: '#292D3D',
  muted: '#565D70',
  border: '#BEC5DD',

  success: '#28674D',
  danger: '#A43648',
  brown: '#A15F49',

  // Renkli butonların üzerindeki yazı rengi (iki temada da beyaz)
  white: '#FFFFFF',
};

// Karanlık tema: aynı anahtarlar, koyu zemin üzerinde okunabilir tonlar.
// Kontrast hedefleri: metin >= 4,5:1, ikon ve büyük başlık >= 3:1,
// renkli buton üzerindeki beyaz yazı >= 4,5:1.
export const DARK_COLORS = {
  primary: '#6373AF',
  secondary: '#4E6FAE',
  accent: '#B0577A',

  lavender: '#262A3A',
  blue: '#1E2A3C',
  rose: '#36232C',
  peach: '#32251E',

  mediumBlue: '#7693C5',
  mediumRose: '#D68B9F',
  mediumPeach: '#F8C4B5',

  background: '#12141A',
  surface: '#1C1F28',

  text: '#ECEEF5',
  muted: '#AAB1C4',
  border: '#6A7290',

  success: '#7FD3A8',
  danger: '#F29BAA',
  brown: '#C98B6E',

  white: '#FFFFFF',
};

// Geriye dönük uyumluluk: tema dışında kullanılan yerler açık temayı alır.
export const COLORS = LIGHT_COLORS;

export const FONTS = {
  title: 'MarckScript_400Regular',
  regular: 'Andika_400Regular',
  bold: 'Andika_700Bold',
};
