import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { AppLanguage } from "../theme/theme";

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

  const navigationItems = [
    {
      label: language === "en" ? "Dashboard" : "لوحة التحكم",
      path: "/dashboard",
    },
    {
      label: language === "en" ? "Forklifts" : "الرافعات الشوكية",
      path: "/forklifts",
    },
    {
  label: language === "en" ? "Work Orders" : "أوامر العمل",
  path: "/workorders",
},
    {
      label: language === "en" ? "Reports" : "التقارير",
      path: "/reports",
    },
  ];

  return (
    <Box
      sx={{
        width: 280,
        height: "100%",
        bgcolor: "background.paper",
        display: "flex",
        flexDirection: "column",
        p: 2,
      }}
    >
      <Box sx={{ px: 1, py: 2 }}>
        <Typography
          variant="h6"
          color="primary"
          sx={{ fontWeight: 700 }}
        >
          {language === "en" ? "Oscar OMMS" : "أوسكار OMMS"}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {language === "en"
            ? "Maintenance operations hub"
            : "مركز عمليات الصيانة"}
        </Typography>
      </Box>

      <Divider />

      <List disablePadding sx={{ mt: 1, flexGrow: 1 }}>
        {navigationItems.map((item) => {
          const isActive = currentPath === item.path;

          return (
            <ListItemButton
              key={item.path}
              selected={isActive}
              sx={{ borderRadius: 2, mb: 0.5 }}
              onClick={() => {
                navigate(item.path);
                onClose();
              }}
            >
              <ListItemText
                primary={
                  <Typography
                    sx={{
                      fontWeight: isActive ? 700 : 500,
                    }}
                  >
                    {item.label}
                  </Typography>
                }
              />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ mb: 2 }} />

      <ListItemButton
        sx={{ borderRadius: 2 }}
        onClick={() => {
          onLogout();
          onClose();
        }}
      >
        <ListItemText
          primary={language === "en" ? "Log out" : "تسجيل الخروج"}
        />
      </ListItemButton>
    </Box>
  );
};

export default Sidebar;