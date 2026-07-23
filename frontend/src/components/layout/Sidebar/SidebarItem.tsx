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
        height: 54,
        borderRadius: 3,
        mb: 1,
        position: "relative",
        transition: "all .2s ease",

        "&:hover": {
          bgcolor: "#F4F7FB",
        },

        "&.Mui-selected": {
          bgcolor: "#E8F1FF",
          color: "primary.main",

          "& .MuiListItemIcon-root": {
            color: "primary.main",
          },

          "&::before": {
            content: '""',
            position: "absolute",
            left: 0,
            width: 4,
            height: 30,
            borderRadius: 10,
            bgcolor: "primary.main",
          },
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 42,
          color: active ? "primary.main" : "#64748B",
        }}
      >
        <Icon />
      </ListItemIcon>

      <ListItemText
        primary={
          <Typography
            sx={{
              fontWeight: active ? 700 : 500,
              fontSize: 15,
            }}
          >
            {label}
          </Typography>
        }
      />

      {active && (
        <ChevronRightRoundedIcon
          color="primary"
          fontSize="small"
        />
      )}
    </ListItemButton>
  );
}