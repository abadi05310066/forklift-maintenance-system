import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  InputBase,
  Paper,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import LanguageSwitcher from "../../LanguageSwitcher";
import type { AppLanguage } from "../../../theme/theme";

import logo from "../../../assets/logo/logo.png";

type HeaderProps = {
  title: string;
  language: AppLanguage;
  setLanguage: (value: AppLanguage) => void;
  onMenuClick: () => void;
  onLogout: () => void;
};

const Header = ({
  language,
  setLanguage,
  onMenuClick,
  onLogout,
}: HeaderProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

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
          minHeight: {
            xs: 64,
            md: 72,
          },
          display: "flex",
          gap: {
            xs: 1,
            md: 2,
          },
          px: {
            xs: 2,
            md: 3,
          },
        }}
      >
        {/* Mobile Menu */}
        <IconButton
          onClick={onMenuClick}
          sx={{
            display: {
              xs: "flex",
              lg: "none",
            },
          }}
        >
          <MenuRoundedIcon />
        </IconButton>

        {/* Logo + Factory Name */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            flex: 1,
            overflow: "hidden",
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Oscar Paints"
            sx={{
              width: 52,
              height: 52,
              objectFit: "contain",
              filter: "drop-shadow(0 6px 14px rgba(0,0,0,.18))",
              userSelect: "none",
            }}
          />

          <Box sx={{ overflow: "hidden" }}>
            <Typography
              noWrap
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: 18,
                  md: 21,
                },
                lineHeight: 1.15,
              }}
            >
              مصنع دهانات أوسكار
            </Typography>

            <Typography
              noWrap
              sx={{
                color: "#64748B",
                fontSize: 13,
                letterSpacing: 1.2,
              }}
            >
              OSCAR PAINTS FACTORY
            </Typography>
          </Box>
        </Box>

        {/* Search */}
        <Paper
          elevation={0}
          sx={{
            display: {
              xs: "none",
              md: "flex",
            },
            flex: 1,
            maxWidth: 500,
            alignItems: "center",
            px: 2,
            height: 46,
            borderRadius: 3,
            bgcolor: "#F5F7FA",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <SearchRoundedIcon
            sx={{
              color: "#94A3B8",
            }}
          />

          <InputBase
            placeholder={language === "en" ? "Search..." : "بحث..."}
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
        {!isMobile && (
          <IconButton>
            <NotificationsNoneRoundedIcon />
          </IconButton>
        )}

        {/* User */}
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: {
              xs: 36,
              md: 40,
            },
            height: {
              xs: 36,
              md: 40,
            },
            fontWeight: 700,
          }}
        >
          OA
        </Avatar>

        {/* Logout */}
        {!isMobile && (
          <IconButton
            color="error"
            onClick={onLogout}
          >
            <LogoutRoundedIcon />
          </IconButton>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;