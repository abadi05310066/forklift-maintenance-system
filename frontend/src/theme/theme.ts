import { createTheme, responsiveFontSizes } from '@mui/material/styles';

export type AppLanguage = 'en' | 'ar';

export const getAppTheme = (direction: 'ltr' | 'rtl') =>
  responsiveFontSizes(
    createTheme({
      direction,
      palette: {
        mode: 'light',
        primary: {
          main: '#1E4D8C',
          light: '#4A78B8',
          dark: '#123A64',
        },
        secondary: {
          main: '#2F8F73',
          light: '#59B391',
          dark: '#1E6A53',
        },
        background: {
          default: '#F4F7FB',
          paper: '#FFFFFF',
        },
        text: {
          primary: '#0F172A',
          secondary: '#475569',
        },
      },
      shape: {
        borderRadius: 16,
      },
      typography: {
        fontFamily: 'Inter, Roboto, Arial, sans-serif',
        h1: { fontWeight: 700 },
        h2: { fontWeight: 700 },
        h3: { fontWeight: 600 },
        h4: { fontWeight: 600 },
        button: { textTransform: 'none', fontWeight: 600 },
      },
      components: {
        MuiAppBar: {
          styleOverrides: {
            root: {
              borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
            },
          },
        },
        MuiPaper: {
          styleOverrides: {
            rounded: {
              borderRadius: 16,
            },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 999,
              boxShadow: 'none',
              padding: '10px 18px',
            },
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
            },
          },
        },
      },
    }),
  );
