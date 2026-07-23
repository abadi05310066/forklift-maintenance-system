import { createTheme, responsiveFontSizes } from "@mui/material/styles";

export type AppLanguage = "en" | "ar";

export const getAppTheme = (direction: "ltr" | "rtl") =>
  responsiveFontSizes(
    createTheme({
      direction,

      palette: {
        mode: "light",

        primary: {
          main: "#0057B8",
          light: "#3A82D6",
          dark: "#003E84",
          contrastText: "#FFFFFF",
        },

        secondary: {
          main: "#00A389",
          light: "#34BFA6",
          dark: "#00715F",
        },

        success: {
          main: "#16A34A",
        },

        warning: {
          main: "#F59E0B",
        },

        error: {
          main: "#DC2626",
        },

        background: {
          default: "#F5F7FA",
          paper: "#FFFFFF",
        },

        text: {
          primary: "#111827",
          secondary: "#6B7280",
        },

        divider: "#E5E7EB",
      },

      shape: {
        borderRadius: 14,
      },

      typography: {
        fontFamily:
          '"IBM Plex Sans Arabic","IBM Plex Sans","Inter","Roboto",sans-serif',

        h1: {
          fontWeight: 700,
        },

        h2: {
          fontWeight: 700,
        },

        h3: {
          fontWeight: 700,
        },

        h4: {
          fontWeight: 600,
        },

        h5: {
          fontWeight: 600,
        },

        h6: {
          fontWeight: 600,
        },

        subtitle1: {
          fontWeight: 600,
        },

        body1: {
          fontSize: 15,
        },

        body2: {
          fontSize: 14,
        },

        button: {
          textTransform: "none",
          fontWeight: 600,
        },
      },

      components: {
        MuiCssBaseline: {
          styleOverrides: {
            body: {
              backgroundColor: "#F5F7FA",
            },
          },
        },

        MuiPaper: {
          styleOverrides: {
            root: {
              borderRadius: 16,
              boxShadow: "0 8px 24px rgba(15,23,42,.06)",
              border: "1px solid #EEF2F7",
            },
          },
        },

        MuiCard: {
          styleOverrides: {
            root: {
              borderRadius: 18,
              boxShadow: "0 8px 24px rgba(15,23,42,.06)",
              border: "1px solid #EEF2F7",
            },
          },
        },

        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              borderRadius: 12,
              height: 42,
              paddingInline: 22,
              fontWeight: 600,
            },

            contained: {
              boxShadow: "none",
            },
          },
        },

        MuiOutlinedInput: {
          styleOverrides: {
            root: {
              borderRadius: 12,
              background: "#FFFFFF",
            },
          },
        },

        MuiTableHead: {
          styleOverrides: {
            root: {
              background: "#F9FAFB",
            },
          },
        },

        MuiChip: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              fontWeight: 600,
            },
          },
        },

        MuiAppBar: {
          styleOverrides: {
            root: {
              background: "#FFFFFF",
              color: "#111827",
              boxShadow: "none",
              borderBottom: "1px solid #E5E7EB",
            },
          },
        },

        MuiDrawer: {
          styleOverrides: {
            paper: {
              borderRight: "1px solid #E5E7EB",
              background: "#FFFFFF",
            },
          },
        },
      },
    })
  );