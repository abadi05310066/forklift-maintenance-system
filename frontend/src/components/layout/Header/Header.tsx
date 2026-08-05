import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  InputBase,
  Paper,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import LanguageSwitcher from "../../LanguageSwitcher";
import type { AppLanguage } from "../../../theme/theme";

const drawerWidth = 290;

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

  const isMobile = useMediaQuery(
    theme.breakpoints.down("lg")
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "rgba(255,255,255,.75)",
        backdropFilter: "blur(18px)",
        borderBottom: "1px solid rgba(226,232,240,.7)",
        color: "#111827",
        zIndex: 1201,

        ...(isMobile
  ? {}
  : {
      width: `calc(100% - ${drawerWidth}px)`,
      marginInlineStart: `${drawerWidth}px`,
    }),
      }}
    >
      <Toolbar
        sx={{
          minHeight: {
            xs: 64,
            md: 72,
          },

          px: {
            xs: 3,
            md: 4,
          },

          display: "flex",
          alignItems: "center",
          gap: 2,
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

        {/* Search Area */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
          }}
        >
          <Paper
            elevation={0}
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },

              width: 620,

              alignItems: "center",

              px: 2.5,

              height: 48,

              borderRadius: "999px",

              bgcolor: "#F8FAFC",

              border: "1px solid #E2E8F0",

              transition: ".25s",

              "&:hover": {
                borderColor: "#A855F7",
                boxShadow:
                  "0 6px 18px rgba(124,58,237,.10)",
              },

              "&:focus-within": {
                borderColor: "#7C3AED",
                boxShadow:
                  "0 0 0 4px rgba(124,58,237,.12)",
              },
            }}
          >
            <SearchRoundedIcon
              sx={{
                color: "#94A3B8",
                fontSize: 22,
                mr: 1.5,
              }}
            />

            <InputBase
              placeholder={
                language === "ar"
                  ? "ابحث عن رافعة، أمر عمل، مستخدم..."
                  : "Search forklifts, work orders..."
              }
              sx={{
                flex: 1,

                fontSize: 15,

                "& input::placeholder": {
                  opacity: 1,
                  color: "#94A3B8",
                },
              }}
            />

            <Box
              sx={{
                px: 1.3,
                py: .45,

                borderRadius: 2,

                bgcolor: "#EEF2FF",

                color: "#6366F1",

                fontWeight: 700,

                fontSize: 11,

                letterSpacing: .5,
              }}
            >
              Ctrl + K
            </Box>
          </Paper>
        </Box>

        {/* Right Actions */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            flexShrink: 0,
          }}
        >
          <LanguageSwitcher
            language={language}
            onChange={setLanguage}
          />

          {!isMobile && (
            <IconButton>
              <NotificationsNoneRoundedIcon />
            </IconButton>
          )}

          <Avatar
            sx={{
              bgcolor: "primary.main",

              width: 40,
              height: 40,

              fontWeight: 700,
            }}
          >
            OA
          </Avatar>

          {!isMobile && (
            <IconButton
              onClick={onLogout}
              sx={{
                color: "#64748B",

                "&:hover": {
                  color: "#DC2626",
                  bgcolor:
                    "rgba(220,38,38,.08)",
                },
              }}
            >
              <LogoutRoundedIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;