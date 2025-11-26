const COLORS = {
  // primary: "#017e3c",
  primary: "#2BB673",
  // secondary: "#01a850",
  secondary: "#006838",
  lightPrimary: '#d9f2e5',

  error: "#E01D1D",
  lightError: "#ffeeee",
  success: "#00A57A",
  alert: "#ffa627",

  gray: "#b0b0b0",
  lightGray: "#eeeeee",
  grayDark: "#333333",
  black: "#000000",

  white: "#ffffff",
  lightWhite: "#f9fafb",
  darkWhite: "#eeeeee"
};

const FONT = {
  extraLight: "Nexa-extralight",
  light: "Nexa-light",
  regular: "Nexa-regular",
  bold: "Nexa-bold",
  heavy: "Nexa-heavy",
};

const SIZES = {
  xSmall: 12,
  small: 14,
  medium: 18,
  large: 24,
  xLarge: 30,
  xxLarge: 40,
};

const SHADOWS = {
  small: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5.84,
    elevation: 5,
  },
};

export { COLORS, FONT, SIZES, SHADOWS };
