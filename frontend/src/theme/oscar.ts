// =====================================================
// Oscar Paints Factory Design System
// =====================================================

// -----------------------------------------------------
// Colors
// -----------------------------------------------------

export const OscarColors = {
  // Brand
  primary: "#2E2C72",
  primaryLight: "#EEF2FF",
  primaryDark: "#221F5B",

  navy: "#2E2C72",
  blue: "#1878A8",
  purple: "#7A3E9D",
  magenta: "#D2396C",
  orange: "#F77737",
  yellow: "#FDBF1C",

  // Base
  white: "#FFFFFF",
  black: "#000000",

  // Backgrounds
  background: "#F8FAFC",
  surface: "#FFFFFF",

  // Text
  textPrimary: "#1E293B",
  textSecondary: "#64748B",

  // Status
  success: "#16A34A",
  warning: "#F59E0B",
  error: "#DC2626",
  info: "#0284C7",

  // Borders
  border: "#E2E8F0",

  // Neutral Scale
  neutral50: "#F8FAFC",
  neutral100: "#F1F5F9",
  neutral200: "#E2E8F0",
  neutral300: "#CBD5E1",
  neutral400: "#94A3B8",
  neutral500: "#64748B",
  neutral600: "#475569",
  neutral700: "#334155",
  neutral800: "#1E293B",
  neutral900: "#0F172A",

  // UI States
  hover: "rgba(15,23,42,.04)",
  selected: "rgba(15,23,42,.08)",
  disabled: "rgba(15,23,42,.26)",
  disabledBg: "rgba(15,23,42,.12)",
  overlay: "rgba(15,23,42,.45)",
  focus: "#2563EB",
};

// -----------------------------------------------------
// Gradients
// -----------------------------------------------------

export const OscarGradients = {
  primary:
    "linear-gradient(90deg,#FDBF1C 0%,#F77737 25%,#D2396C 50%,#7A3E9D 75%,#1878A8 100%)",

  hero:
    "linear-gradient(135deg,#2E2C72 0%,#3B2F75 45%,#1878A8 100%)",

  dark:
    "linear-gradient(180deg,#2E2C72 0%,#1F4F7B 100%)",
};

// -----------------------------------------------------
// Radius
// -----------------------------------------------------

export const OscarRadius = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 30,
  round: 999,
};

// -----------------------------------------------------
// Shadows
// -----------------------------------------------------

export const OscarShadow = {
  xs: "0 1px 2px rgba(15,23,42,.05)",

  sm: "0 4px 10px rgba(15,23,42,.06)",

  card: "0 10px 30px rgba(15,76,129,.08)",

  hover: "0 18px 45px rgba(15,76,129,.14)",

  dialog: "0 30px 80px rgba(0,0,0,.18)",

  button: "0 8px 20px rgba(46,44,114,.20)",

  floating: "0 20px 50px rgba(15,23,42,.15)",
};

// -----------------------------------------------------
// Animations
// -----------------------------------------------------

export const OscarAnimation = {
  fast: "150ms",
  normal: "250ms",
  slow: "400ms",
};

// -----------------------------------------------------
// Transitions
// -----------------------------------------------------

export const OscarTransition = {
  fast: "all 150ms ease",

  normal: "all 250ms ease",

  slow: "all 400ms ease",

  hover:
    "transform 250ms ease, box-shadow 250ms ease",

  fade: "opacity 250ms ease",
};

// -----------------------------------------------------
// Spacing
// -----------------------------------------------------

export const OscarSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// -----------------------------------------------------
// Z-Index
// -----------------------------------------------------

export const OscarZIndex = {
  appBar: 1100,
  drawer: 1200,
  dialog: 1300,
  snackbar: 1400,
  tooltip: 1500,
};

// -----------------------------------------------------
// Factory Information
// -----------------------------------------------------

export const OscarFactory = {
  arabicName: "مصنع دهانات أوسكار",
  englishName: "Oscar Paints Factory",
  slogan: "جمال يدوم لأجيال",
};