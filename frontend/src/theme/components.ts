import type { Components, Theme } from "@mui/material/styles";

import {
  OscarColors,
  OscarRadius,
  OscarShadow,
  OscarTransition,
} from "./oscar";

export const components: Components<Theme> = {
  // =====================================================
  // Css Baseline
  // =====================================================

  MuiCssBaseline: {
    styleOverrides: {
      html: {
        scrollBehavior: "smooth",
      },

      "*": {
        boxSizing: "border-box",
      },

      body: {
        backgroundColor: OscarColors.background,
        color: OscarColors.textPrimary,
        textRendering: "optimizeLegibility",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      },

      "::-webkit-scrollbar": {
        width: 10,
        height: 10,
      },

      "::-webkit-scrollbar-thumb": {
        background: OscarColors.neutral300,
        borderRadius: OscarRadius.round,
      },

      "::-webkit-scrollbar-thumb:hover": {
        background: OscarColors.primary,
      },

      "::-webkit-scrollbar-track": {
        background: OscarColors.neutral100,
      },

      a: {
        color: "inherit",
        textDecoration: "none",
      },

      img: {
        maxWidth: "100%",
        display: "block",
      },
    },
  },

  // =====================================================
  // Button
  // =====================================================

  MuiButton: {
    defaultProps: {
      disableElevation: true,
      size: "medium",
      variant: "contained",
    },

    styleOverrides: {
      root: {
        minHeight: 42,
        borderRadius: OscarRadius.md,
        textTransform: "none",
        fontWeight: 700,
        letterSpacing: 0.2,
        padding: "10px 20px",
        transition: OscarTransition.normal,
        boxShadow: "none",
      },

      contained: {
        "&:hover": {
          boxShadow: OscarShadow.button,
          transform: "translateY(-1px)",
        },

        "&:active": {
          transform: "translateY(0)",
        },
      },

      containedPrimary: {
        color: OscarColors.white,
      },

      outlined: {
        borderWidth: 1.5,

        "&:hover": {
          borderWidth: 1.5,
        },
      },

      text: {
        "&:hover": {
          backgroundColor: OscarColors.hover,
        },
      },
    },
  },

  // =====================================================
  // Card
  // =====================================================

  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.lg,
        border: `1px solid ${OscarColors.border}`,
        boxShadow: OscarShadow.card,
        transition: OscarTransition.hover,
        overflow: "hidden",

        "&:hover": {
          boxShadow: OscarShadow.hover,
          transform: "translateY(-2px)",
        },
      },
    },
  },

  // =====================================================
  // Paper
  // =====================================================

  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.lg,
        border: `1px solid ${OscarColors.border}`,
        backgroundImage: "none",
      },

      elevation1: {
        boxShadow: OscarShadow.card,
      },
    },
  },

  // =====================================================
  // TextField
  // =====================================================

  MuiTextField: {
    defaultProps: {
      variant: "outlined",
      size: "small",
      fullWidth: true,
    },
  },

  // =====================================================
  // Input Label
  // =====================================================

  MuiInputLabel: {
    styleOverrides: {
      root: {
        fontWeight: 500,
      },

      outlined: {
        "&.Mui-focused": {
          color: OscarColors.primary,
        },
      },
    },
  },

  // =====================================================
  // Outlined Input
  // =====================================================

  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.md,
        backgroundColor: OscarColors.surface,
        transition: OscarTransition.normal,

        "& input": {
          paddingTop: 12,
          paddingBottom: 12,
        },

        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: OscarColors.primary,
        },

        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: OscarColors.primary,
          borderWidth: 2,
        },

        "&.Mui-error .MuiOutlinedInput-notchedOutline": {
          borderWidth: 2,
        },

        "&.Mui-disabled": {
          backgroundColor: OscarColors.neutral100,
        },
      },

      notchedOutline: {
        borderColor: OscarColors.border,
      },
    },
  },
    // =====================================================
  // Chips
  // =====================================================

  MuiChip: {
    defaultProps: {
      size: "medium",
    },

    styleOverrides: {
      root: {
        borderRadius: OscarRadius.round,
        fontWeight: 600,
        transition: OscarTransition.fast,
      },

      filled: {
        border: "none",
      },

      outlined: {
        borderWidth: 1.5,
      },

      deleteIcon: {
        fontSize: 18,
      },
    },
  },

  // =====================================================
  // Dialog
  // =====================================================

  MuiDialog: {
    defaultProps: {
      fullWidth: true,
      maxWidth: "sm",
    },

    styleOverrides: {
      paper: {
        borderRadius: OscarRadius.xl,
        boxShadow: OscarShadow.dialog,
        overflow: "hidden",
      },
    },
  },

  MuiDialogTitle: {
    styleOverrides: {
      root: {
        fontWeight: 700,
        paddingBottom: 8,
      },
    },
  },

  MuiDialogContent: {
    styleOverrides: {
      root: {
        paddingTop: 8,
      },
    },
  },

  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: 16,
      },
    },
  },

  // =====================================================
  // Tooltip
  // =====================================================

  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        borderRadius: OscarRadius.sm,
        fontSize: 12,
        padding: "8px 12px",
      },

      arrow: {
        color: OscarColors.textPrimary,
      },
    },
  },

  // =====================================================
  // Divider
  // =====================================================

  MuiDivider: {
    styleOverrides: {
      root: {
        borderColor: OscarColors.border,
      },
    },
  },

  // =====================================================
  // Avatar
  // =====================================================

  MuiAvatar: {
    styleOverrides: {
      root: {
        fontWeight: 700,
        backgroundColor: OscarColors.primary,
        color: OscarColors.white,
      },
    },
  },

  // =====================================================
  // Icon Button
  // =====================================================

  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.md,
        transition: OscarTransition.fast,

        "&:hover": {
          backgroundColor: OscarColors.hover,
        },
      },
    },
  },

  // =====================================================
  // Menu
  // =====================================================

  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: OscarRadius.lg,
        border: `1px solid ${OscarColors.border}`,
        boxShadow: OscarShadow.card,
        marginTop: 6,
      },
    },
  },

  MuiMenuItem: {
    styleOverrides: {
      root: {
        minHeight: 42,
        margin: 4,
        borderRadius: OscarRadius.md,
        transition: OscarTransition.fast,

        "&:hover": {
          backgroundColor: OscarColors.hover,
        },

        "&.Mui-selected": {
          backgroundColor: OscarColors.primaryLight,

          "&:hover": {
            backgroundColor: OscarColors.primaryLight,
          },
        },
      },
    },
  },

  // =====================================================
  // App Bar
  // =====================================================

  MuiAppBar: {
    styleOverrides: {
      root: {
        backgroundColor: OscarColors.white,
        color: OscarColors.textPrimary,
        backgroundImage: "none",
        boxShadow: "none",
        borderBottom: `1px solid ${OscarColors.border}`,
      },
    },
  },

  // =====================================================
  // Drawer
  // =====================================================

  MuiDrawer: {
    styleOverrides: {
      paper: {
        backgroundColor: OscarColors.white,
        borderRight: `1px solid ${OscarColors.border}`,
        boxSizing: "border-box",
      },
    },
  }, 
   // =====================================================
  // Tabs
  // =====================================================

  MuiTabs: {
    styleOverrides: {
      indicator: {
        height: 3,
        borderRadius: 3,
        backgroundColor: OscarColors.primary,
      },
    },
  },

  MuiTab: {
    styleOverrides: {
      root: {
        minHeight: 48,
        textTransform: "none",
        fontWeight: 600,
        transition: OscarTransition.fast,

        "&.Mui-selected": {
          color: OscarColors.primary,
        },
      },
    },
  },

  // =====================================================
  // Accordion
  // =====================================================

  MuiAccordion: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.lg,
        border: `1px solid ${OscarColors.border}`,
        boxShadow: "none",

        "&::before": {
          display: "none",
        },
      },
    },
  },

  MuiAccordionSummary: {
    styleOverrides: {
      root: {
        minHeight: 56,
        fontWeight: 700,
      },
    },
  },

  MuiAccordionDetails: {
    styleOverrides: {
      root: {
        paddingTop: 0,
      },
    },
  },

  // =====================================================
  // Checkbox
  // =====================================================

  MuiCheckbox: {
    styleOverrides: {
      root: {
        color: OscarColors.neutral400,

        "&.Mui-checked": {
          color: OscarColors.primary,
        },
      },
    },
  },

  // =====================================================
  // Radio
  // =====================================================

  MuiRadio: {
    styleOverrides: {
      root: {
        color: OscarColors.neutral400,

        "&.Mui-checked": {
          color: OscarColors.primary,
        },
      },
    },
  },

  // =====================================================
  // Switch
  // =====================================================

  MuiSwitch: {
    styleOverrides: {
      switchBase: {
        "&.Mui-checked": {
          color: OscarColors.primary,
        },

        "&.Mui-checked + .MuiSwitch-track": {
          backgroundColor: OscarColors.primary,
        },
      },
    },
  },

  // =====================================================
  // Table
  // =====================================================

  MuiTableHead: {
    styleOverrides: {
      root: {
        backgroundColor: OscarColors.neutral50,
      },
    },
  },

  MuiTableCell: {
    styleOverrides: {
      head: {
        fontWeight: 700,
      },

      root: {
        borderBottom: `1px solid ${OscarColors.border}`,
      },
    },
  },

  MuiTableRow: {
    styleOverrides: {
      root: {
        transition: OscarTransition.fast,

        "&:hover": {
          backgroundColor: OscarColors.hover,
        },
      },
    },
  },

  // =====================================================
  // Pagination
  // =====================================================

  MuiPaginationItem: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.md,

        "&.Mui-selected": {
          backgroundColor: OscarColors.primary,
          color: OscarColors.white,

          "&:hover": {
            backgroundColor: OscarColors.primary,
          },
        },
      },
    },
  },

  // =====================================================
  // Skeleton
  // =====================================================

  MuiSkeleton: {
    defaultProps: {
      animation: "wave",
    },
  },

  // =====================================================
  // Linear Progress
  // =====================================================

  MuiLinearProgress: {
    styleOverrides: {
      root: {
        height: 8,
        borderRadius: OscarRadius.round,
      },
    },
  },

  // =====================================================
  // Circular Progress
  // =====================================================

  MuiCircularProgress: {
    defaultProps: {
      thickness: 4,
    },
  },

  // =====================================================
  // Snackbar
  // =====================================================

  MuiSnackbar: {
    defaultProps: {
      anchorOrigin: {
        vertical: "bottom",
        horizontal: "right",
      },
    },
  },

  // =====================================================
  // Alert
  // =====================================================

  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: OscarRadius.md,
      },

      standardSuccess: {
        border: `1px solid ${OscarColors.success}`,
      },

      standardError: {
        border: `1px solid ${OscarColors.error}`,
      },

      standardWarning: {
        border: `1px solid ${OscarColors.warning}`,
      },

      standardInfo: {
        border: `1px solid ${OscarColors.info}`,
      },
    },
  },
};