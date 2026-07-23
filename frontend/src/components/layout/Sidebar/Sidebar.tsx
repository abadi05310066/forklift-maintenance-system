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

  return (
    <Paper
      elevation={0}
      sx={{
        width: 290,
        height: "100%",
        minHeight: "calc(100vh - 32px)",
        borderRadius: 6,
        bgcolor: "#ffffff",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #E5E7EB",
        overflow: "hidden",
        boxShadow: "0 20px 45px rgba(15,23,42,.08)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "18px !important",
        }}
      />

      <SidebarHeader language={language} />

      <Divider />

      <Box
        sx={{
          flex: 1,
          px: 2,
          py: 2,
          overflowY: "auto",

          "&::-webkit-scrollbar": {
            width: 6,
          },

          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#CBD5E1",
            borderRadius: 99,
          },
        }}
      >
        <SidebarSection
          items={navigation}
          language={language}
          activePath={currentPath}
          onNavigate={(path) => {
            navigate(path);
            onClose();
          }}
        />
      </Box>

      <Divider />

      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={() => {
            onLogout();
            onClose();
          }}
          sx={{
            borderRadius: 4,
            py: 1.5,
            transition: ".25s",

            "&:hover": {
              bgcolor: "#FEF2F2",
              transform: "translateY(-2px)",
            },
          }}
        >
          <ListItemIcon>
            <LogoutRoundedIcon color="error" />
          </ListItemIcon>

          <ListItemText
            primary={
              <Typography
                fontWeight={700}
                fontSize={14}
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