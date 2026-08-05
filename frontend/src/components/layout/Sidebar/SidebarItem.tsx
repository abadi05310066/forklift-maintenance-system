import {
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import type { SvgIconComponent } from "@mui/icons-material";

type SidebarItemProps = {
  label: string;
  icon: SvgIconComponent;
  active?: boolean;
  onClick?: () => void;
};

export default function SidebarItem({
  label,
  icon: Icon,
  active = false,
  onClick,
}: SidebarItemProps) {
  return (
    <ListItemButton
      selected={active}
      onClick={onClick}
      sx={{
        minHeight: 54,

        mb: 1,

        px: 2.2,

        borderRadius: 3,

        position: "relative",

        color: "rgba(255,255,255,.75)",

        transition: ".30s",

        "&:hover": {
          bgcolor: "rgba(255,255,255,.08)",
          color: "#fff",
          transform: "translateX(4px)",

          "& .MuiListItemIcon-root": {
            color: "#fff",
          },
        },

        "&.Mui-selected": {
          color: "#fff",

          background:
            "linear-gradient(90deg,#7C3AED,#5B4BDB)",

          boxShadow:
            "0 12px 28px rgba(124,58,237,.35)",

          "&:hover": {
            background:
              "linear-gradient(90deg,#8B5CF6,#6D4AFF)",
          },

          "& .MuiListItemIcon-root": {
            color: "#fff",
          },

          "&::before": {
            display: "none",
          },
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 42,

          color: active
            ? "#fff"
            : "rgba(255,255,255,.60)",

          transition: ".30s",
        }}
      >
        <Icon fontSize="small" />
      </ListItemIcon>

      <ListItemText
        primary={
          <Typography
            noWrap
            sx={{
              fontSize: 14,

              fontWeight: active ? 700 : 600,
            }}
          >
            {label}
          </Typography>
        }
      />

      <ChevronRightRoundedIcon
        sx={{
          fontSize: 18,

          color: "#fff",

          opacity: active ? 1 : 0,

          transform: active
            ? "translateX(0)"
            : "translateX(-8px)",

          transition: ".30s",
        }}
      />
    </ListItemButton>
  );
}