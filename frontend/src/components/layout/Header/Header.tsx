import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  InputBase,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import LanguageSwitcher from "../../LanguageSwitcher";
import type { AppLanguage } from "../../../theme/theme";

type HeaderProps = {
  title: string;
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  onMenuClick: () => void;
  onLogout: () => void;
};

const Header = ({
  title,
  language,
  setLanguage,
  onMenuClick,
  onLogout,
}: HeaderProps) => {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid #E5E7EB",
        color: "#111827",
        zIndex: 1201,
      }}
    >
      <Toolbar
        sx={{
          height: 72,
          display: "flex",
          gap: 2,
        }}
      >
        {/* Mobile Menu */}
        <IconButton
          onClick={onMenuClick}
          sx={{
            display: { xs: "flex", md: "none" },
          }}
        >
          <MenuRoundedIcon />
        </IconButton>

        {/* Title */}
        <Box sx={{ minWidth: 220 }}>
          <Typography
            sx={{
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            {language === "en"
              ? "Operations Management System"
              : "نظام إدارة عمليات الصيانة"}
          </Typography>
        </Box>

        {/* Search */}
        <Paper
          elevation={0}
          sx={{
            flex: 1,
            maxWidth: 500,
            display: "flex",
            alignItems: "center",
            px: 2,
            height: 46,
            borderRadius: 3,
            bgcolor: "#F5F7FA",
          }}
        >
          <SearchRoundedIcon
            sx={{
              color: "#94A3B8",
            }}
          />

          <InputBase
            placeholder={
              language === "en"
                ? "Search..."
                : "بحث..."
            }
            sx={{
              ml: 1,
              flex: 1,
            }}
          />
        </Paper>

        {/* Language */}
        <LanguageSwitcher
          language={language}
          onChange={setLanguage}
        />

        {/* Notifications */}
        <IconButton>
          <NotificationsNoneRoundedIcon />
        </IconButton>

        {/* User */}
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 38,
            height: 38,
            fontSize: 15,
            fontWeight: 700,
          }}
        >
          OA
        </Avatar>

        {/* Logout */}
        <IconButton
          color="error"
          onClick={onLogout}
        >
          <LogoutRoundedIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;