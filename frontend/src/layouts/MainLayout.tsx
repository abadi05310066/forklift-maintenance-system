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

const drawerWidth = 300;

export default function MainLayout({
  children,
  language,
  setLanguage,
  onLogout,
}: MainLayoutProps) {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((v) => !v);
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#EEF4FF 0%,#F7F9FC 30%,#FFFFFF 100%)",
      }}
    >
      {!isMobile && (
        <Box
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            p: 2,
            pr: 0,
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
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              border: "none",
              bgcolor: "transparent",
              boxShadow: "none",
            },
          }}
        >
          <Box sx={{ p: 2 }}>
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
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <Header
          language={language}
          setLanguage={setLanguage}
          onMenuClick={handleDrawerToggle}
          onLogout={onLogout}
          title="Oscar OMMS"
        />

        <Toolbar sx={{ minHeight: "84px !important" }} />

        <Box
          sx={{
            flex: 1,
            px: { xs: 2, md: 4 },
            pb: 4,
            overflowY: "auto",
          }}
        >
          <Box
            sx={{
              minHeight: "100%",
              borderRadius: 5,
              bgcolor: "#fff",
              p: { xs: 2, md: 4 },
              boxShadow: "0 10px 40px rgba(15,23,42,.08)",
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}