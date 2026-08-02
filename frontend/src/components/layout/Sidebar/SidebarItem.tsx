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
        minHeight: 52,
        mb: 0.75,
        px: 2,
        borderRadius: 3,
        position: "relative",
        transition: "all .25s ease",

        "&:hover": {
          bgcolor: active ? "primary.50" : "action.hover",
          transform: "translateX(2px)",
        },

        "&.Mui-selected": {
          bgcolor: "primary.50",
          color: "primary.main",

          "&:hover": {
            bgcolor: "primary.100",
          },

          "& .MuiListItemIcon-root": {
            color: "primary.main",
          },

          "&::before": {
            content: '""',
            position: "absolute",
            insetInlineStart: 0,
            top: "50%",
            transform: "translateY(-50%)",
            width: 4,
            height: 30,
            borderRadius: 99,
            bgcolor: "primary.main",
          },
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 42,
          color: active ? "primary.main" : "text.secondary",
          transition: "all .25s ease",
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
              fontWeight: active ? 700 : 500,
            }}
          >
            {label}
          </Typography>
        }
      />

      <ChevronRightRoundedIcon
        sx={{
          fontSize: 18,
          color: active ? "primary.main" : "transparent",
          opacity: active ? 1 : 0,
          transform: active
            ? "translateX(0)"
            : "translateX(-6px)",
          transition: "all .25s ease",
        }}
      />
    </ListItemButton>
  );
}