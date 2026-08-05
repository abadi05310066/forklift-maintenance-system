import {
  Box,
  Divider,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { useAuthStore } from "../../../store/authStore";
import SidebarHeader from "./SidebarHeader";
import SidebarSection from "./SidebarSection";
import { navigation } from "./navigation";
import type { AppLanguage } from "../../../theme/theme";

type SidebarProps = {
  currentPath: string;
  language: AppLanguage;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
};

const Sidebar = ({
  currentPath,
  language,
  onClose,
  onLogout,
}: SidebarProps) => {
  const navigate = useNavigate();
const hasPermission = useAuthStore(
  (state) => state.hasPermission
);

const filteredNavigation = useMemo(() => {
  return navigation.filter((item) => {
    if (!item.permission) {
      return true;
    }

    return hasPermission(item.permission);
  });
}, [hasPermission]);
  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 300,

        height: "100%",
        minHeight: "100%",

        display: "flex",
        flexDirection: "column",

        overflow: "hidden",
        position: "relative",

        borderRadius: {
          xs: 5,
          md: 7,
        },

        background: `
linear-gradient(
180deg,
#1E1B3A 0%,
#242047 40%,
#171A33 100%
)
`,

        color: "#fff",

        border: "1px solid rgba(255,255,255,.08)",

        boxShadow:
          "0 30px 70px rgba(15,23,42,.30)",
      }}
    >
      {/* Glow Top */}
      <Box
        sx={{
          position: "absolute",
          top: -120,
          right: -90,

          width: 260,
          height: 260,

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(124,58,237,.30), transparent 70%)",

          filter: "blur(30px)",
        }}
      />

      {/* Glow Bottom */}
      <Box
        sx={{
          position: "absolute",
          bottom: -140,
          left: -120,

          width: 260,
          height: 260,

          borderRadius: "50%",

          background:
            "radial-gradient(circle, rgba(249,115,22,.22), transparent 70%)",

          filter: "blur(35px)",
        }}
      />

      <Toolbar
        sx={{
          minHeight: {
            xs: 12,
            md: 18,
          },
        }}
      />

      <SidebarHeader language={language} />

      <Divider
        sx={{
          borderColor: "rgba(255,255,255,.08)",
        }}
      />

      <Box
        sx={{
          flex: 1,
          px: 2,
          py: 2,

          overflowY: "auto",
          overflowX: "hidden",

          position: "relative",
          zIndex: 2,

          "&::-webkit-scrollbar": {
            width: 6,
          },

          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(255,255,255,.20)",
            borderRadius: 999,
          },

          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent",
          },
        }}
      >
        <SidebarSection
          items={filteredNavigation}
          language={language}
          activePath={currentPath}
          onNavigate={(path) => {
            navigate(path);
            onClose();
          }}
        />
      </Box>

      <Divider
        sx={{
          borderColor: "rgba(255,255,255,.08)",
        }}
      />

      <Box
        sx={{
          p: 2,
          position: "relative",
          zIndex: 2,
        }}
      >
        <ListItemButton
          onClick={() => {
            onLogout();
            onClose();
          }}
          sx={{
            borderRadius: 3,
            py: 1.4,

            color: "#fff",

            transition: ".30s",

            "&:hover": {
              bgcolor: "rgba(255,255,255,.08)",
              transform: "translateY(-2px)",
            },

            "&:active": {
              transform: "scale(.98)",
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 40,
              color: "#FF6B6B",
            }}
          >
            <LogoutRoundedIcon />
          </ListItemIcon>

          <ListItemText
            primary={
              <Typography
                fontWeight={700}
                fontSize={14}
                color="inherit"
              >
                {language === "en"
                  ? "Log out"
                  : "تسجيل الخروج"}
              </Typography>
            }
          />
        </ListItemButton>
      </Box>
    </Paper>
  );
};

export default Sidebar;