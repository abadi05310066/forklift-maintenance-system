import type { PaletteOptions } from "@mui/material/styles";
import { OscarColors } from "./oscar";

export const palette: PaletteOptions = {
  mode: "light",

  primary: {
  50: "#EEF4FF",
  100: "#D8E8FF",
  200: "#B6D2FF",
  300: "#86B5FF",
  400: "#4F90FF",
  500: OscarColors.navy,
  600: "#0048A6",
  700: "#003B86",
  800: "#002D66",
  900: "#001E47",

  main: OscarColors.navy,
  light: "#4F90FF",
  dark: "#003B86",
  contrastText: OscarColors.white,
},

  secondary: {
  50: "#EAFBFF",
  100: "#D3F4FF",
  200: "#A7E8FF",
  300: "#73D7FF",
  400: "#35C3FF",
  500: OscarColors.blue,
  600: "#008DBB",
  700: "#006F95",
  800: "#00526E",
  900: "#003547",

  main: OscarColors.blue,
  light: "#35C3FF",
  dark: "#006F95",
  contrastText: OscarColors.white,
},

  success: {
    main: OscarColors.success,
    light: "#4CAF50",
  },

  warning: {
    main: OscarColors.warning,
    light: "#FFB74D",
  },

  error: {
    main: OscarColors.error,
    light: "#EF5350",
  },

  info: {
    main: OscarColors.info,
    light: "#42A5F5",
  },

  background: {
    default: OscarColors.background,
    paper: OscarColors.surface,
  },

  divider: OscarColors.border,

  text: {
    primary: OscarColors.textPrimary,
    secondary: OscarColors.textSecondary,
  },

  action: {
    hover: "rgba(15, 23, 42, 0.04)",
    selected: "rgba(15, 23, 42, 0.08)",
    disabled: "rgba(15, 23, 42, 0.26)",
    disabledBackground: "rgba(15, 23, 42, 0.12)",
  },

  neutral: {
  50: "#F8FAFC",
  100: "#F1F5F9",
  200: "#E2E8F0",
  300: "#CBD5E1",
  400: "#94A3B8",
  500: "#64748B",
  600: "#475569",
  700: "#334155",
  800: "#1E293B",
  900: "#0F172A",
},

surface: {
  main: "#FFFFFF",
  light: "#F8FAFC",
  dark: "#EDF2F7",
},
};