import { useState, type ReactNode } from "react";
import {
  Box,
  Drawer,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useLocation } from "react-router-dom";

import Header from "../components/layout/Header/Header";
import Sidebar from "../components/layout/Sidebar/Sidebar";
import type { AppLanguage } from "../theme/theme";

type MainLayoutProps = {
  children: ReactNode;
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  onLogout: () => void;
};

const drawerWidth = 290;

export default function MainLayout({
  children,
  language,
  setLanguage,
  onLogout,
}: MainLayoutProps) {
  const theme = useTheme();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("lg")
  );

  const location = useLocation();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        overflow: "hidden",
        background: `
linear-gradient(
180deg,
#F3F5FA 0%,
#EEF2F8 45%,
#F8FAFD 100%
),

radial-gradient(
circle at top right,
rgba(91,33,182,.08),
transparent 30%
),

radial-gradient(
circle at bottom left,
rgba(249,115,22,.08),
transparent 35%
)
`,
backgroundAttachment: "fixed",
      }}
    >
      {!isMobile && (
        <Box
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            p: 2,
            display: "flex",
          }}
        >
          <Sidebar
            language={language}
            currentPath={location.pathname}
            open
            onClose={() => {}}
            onLogout={onLogout}
          />
        </Box>
      )}

      {isMobile && (
        <Drawer
          open={mobileOpen}
          onClose={handleDrawerToggle}
          variant="temporary"
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            "& .MuiBackdrop-root": {
              backdropFilter: "blur(10px)",
              background: "rgba(15,23,42,.35)",
            },

            "& .MuiDrawer-paper": {
              width: drawerWidth,
              bgcolor: "transparent",
              border: "none",
              boxShadow: "none",
            },
          }}
        >
          <Box
            sx={{
              p: 2,
              height: "100%",
            }}
          >
            <Sidebar
              language={language}
              currentPath={location.pathname}
              open={mobileOpen}
              onClose={handleDrawerToggle}
              onLogout={onLogout}
            />
          </Box>
        </Drawer>
      )}

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >        <Header
          language={language}
          setLanguage={setLanguage}
          onMenuClick={handleDrawerToggle}
          onLogout={onLogout}
          title="Oscar Enterprise"
        />

        <Toolbar
          sx={{
            minHeight: "72px !important",
          }}
        />

        <Box
          sx={{
            flex: 1,
            overflow: "auto",
            px: {
              xs: 2,
              md: 4,
              lg: 5,
            },
            py: {
              xs: 2,
              md: 3,
            },

            "&::-webkit-scrollbar": {
              width: 8,
              height: 8,
            },

            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(148,163,184,.45)",
              borderRadius: 999,
            },

            "&::-webkit-scrollbar-track": {
              backgroundColor: "transparent",
            },
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 1700,
              mx: "auto",

              display: "flex",
              flexDirection: "column",
              gap: 3,

              animation: "fadeWorkspace .35s ease",

              "@keyframes fadeWorkspace": {
                from: {
                  opacity: 0,
                  transform: "translateY(12px)",
                },

                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}