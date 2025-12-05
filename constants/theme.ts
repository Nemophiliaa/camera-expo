/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

// Branding colors
const backgroundColor = '#000112'; 
const accentYellow = '#FFD301';   

export const Colors = {
  light: {
    text: accentYellow,
    background: backgroundColor,
    tint: accentYellow,
    icon: accentYellow,
    tabIconDefault: accentYellow,
    tabIconSelected: accentYellow,
  },
  dark: {
    text: accentYellow,
    background: backgroundColor,
    tint: accentYellow,
    icon: accentYellow,
    tabIconDefault: accentYellow,
    tabIconSelected: accentYellow,
  },
};

export const Fonts = Platform.select({
  ios: {
    heading: 'Montserrat-Bold',
    body: 'Poppins-Regular',
  },
  android: {
    heading: 'Montserrat-Bold',
    body: 'Poppins-Regular',
  },
  default: {
    heading: 'Montserrat-Bold',
    body: 'Poppins-Regular',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
