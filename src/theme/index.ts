import { MD3LightTheme, type MD3Theme } from 'react-native-paper';

export const appTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#123B5D',
    secondary: '#4C6FFF',
    tertiary: '#F97316',
    background: '#F3F6FB',
    surface: '#FFFFFF',
  },
};

