import { Dimensions, PixelRatio } from 'react-native';
const { width, height } = Dimensions.get('window');
const pixelWidth = PixelRatio.getPixelSizeForLayoutSize(width);
const pixelHeight = PixelRatio.getPixelSizeForLayoutSize(height);
const colors = {
  primary: '#f49e2b',
  // primary: '#FF7465',
  secondary: '#42D6ED',
  primaryLight: '#0062DB',

  blue: '#5272db',
  lightblue: 'rgba(46,92,255,0.2)',

  green: '#2ec400',
  lightGreen: '#E6FEF0',

  lime: '#00BA63',
  emerald: '#2BC978',

  red: '#FF0000',
  lightRed: '#FFF1F0',

  purple: '#6B3CE9',
  lightpurple: '#F3EFFF',

  yellow: '#FFC664',
  lightyellow: '#FFF9EC',

  black: '#000000',
  white: '#FFFFFF',

  lightGray: '#F7F8FB',
  gray: '#a5acaf',
  darkgray: '#646769',

  light: '#F1F1F1',
  dark: '#000',
  transparent: 'transparent',

  sandyBrown: '#F4A460',
  NUM_2G: {
    FREQ_900: "#0000BB",
    FREQ_1800: "#BBBBBB"
  },
  NUM_3G: "#FF99FF",
  NUM_4G: {
    FREQ_850: "#FFFF66",
    FREQ_1800: "#33CC33",
    FREQ_2600: "#800080",
    FREQ_2300: "#330000",
    FREQ_2100: "#FF66CC"
  },
  OTHER: "#FF0000"
};

const sizes = {
  FAN_2G: 1000,
  FAN_3G: 1500,
  FAN_4G: 2000,
  FAN_5G: 2500,
  // global sizes
  base: 8,
  font: 14,
  radius: 30,
  padding: 10,
  padding2: 12,

  // font sizes
  largeTitle: 50,
  h1: 30,
  h2: 22,
  h3: 20,
  h4: 18,
  h5: 15,
  body1: 30,
  body2: 20,
  body3: 16,
  body4: 14,
  body5: 12,

  // src dimensions
  width,
  height,
  pixelHeight,
  pixelWidth
};

const fonts = {
  largeTitle: {
    fontFamily: 'HelveticaNeue',
    fontSize: sizes.largeTitle,
    lineHeight: 55,
  },
  h1: { fontFamily: 'HelveticaNeue', fontSize: sizes.h1, lineHeight: 36 },
  h2: { fontFamily: 'HelveticaNeue-Bold', fontSize: sizes.h2, lineHeight: 30 },
  h3: { fontFamily: 'HelveticaNeue-Bold', fontSize: sizes.h3, lineHeight: 22 },
  h4: { fontFamily: 'HelveticaNeue-Bold', fontSize: sizes.h4, lineHeight: 22 },
  h5: { fontFamily: 'HelveticaNeue-Bold', fontSize: sizes.h5, lineHeight: 22 },
  body1: {
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: sizes.body1,
    lineHeight: 36,
  },
  body2: {
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: sizes.body2,
    lineHeight: 30,
  },
  body3: {
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: sizes.body3,
    lineHeight: 22,
  },
  body4: {
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: sizes.body4,
    lineHeight: 22,
  },
  body5: {
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: sizes.body5,
    lineHeight: 22,
  },
};

export { colors, sizes, fonts };
