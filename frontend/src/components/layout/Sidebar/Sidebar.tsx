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
        width: "100%",
        maxWidth: 290,
        height: "100%",
        minHeight: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        bgcolor: "background.paper",
        borderRadius: {
          xs: 4,
          md: 6,
        },
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "0 16px 40px rgba(15,23,42,.08)",
      }}
    >
      <Toolbar
        sx={{
          minHeight: {
            xs: 12,
            md: 18,
          },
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
          overflowX: "hidden",

          "&::-webkit-scrollbar": {
            width: 6,
          },

          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#CBD5E1",
            borderRadius: 999,
          },

          "&::-webkit-scrollbar-track": {
            bgcolor: "transparent",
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

      <Box
        sx={{
          p: 2,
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
            transition: "all .25s ease",

            "&:hover": {
              bgcolor: "#FEF2F2",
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
            }}
          >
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