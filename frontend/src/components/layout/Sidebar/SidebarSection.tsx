import { useMemo, useState } from "react";
import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

import SidebarItem from "./SidebarItem";
import type { NavigationItem } from "./navigation";

type SidebarSectionProps = {
  items: NavigationItem[];
  language: "ar" | "en";
  activePath: string;
  onNavigate?: (path: string) => void;
};

export default function SidebarSection({
  items,
  language,
  activePath,
  onNavigate,
}: SidebarSectionProps) {
  const defaultState = useMemo(() => {
    const state: Record<string, boolean> = {};

    items.forEach((item) => {
      if (
        item.children?.some((child) => child.path === activePath)
      ) {
        state[item.id] = true;
      }
    });

    return state;
  }, [items, activePath]);

  const [openSections, setOpenSections] =
    useState<Record<string, boolean>>(defaultState);

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <List disablePadding>
      {items.map((item) => {
        const hasChildren = !!item.children?.length;

        if (hasChildren) {
          const open = openSections[item.id] ?? true;

          const hasActiveChild = item.children!.some(
            (child) => child.path === activePath
          );

          return (
            <List
              key={item.id}
              disablePadding
              sx={{ mb: 1 }}
            >
              <ListItemButton
                onClick={() => toggleSection(item.id)}
                sx={{
                  minHeight: 52,
                  borderRadius: 3,
                  px: 2,
                  transition: "all .25s ease",

                  bgcolor: hasActiveChild
                    ? "primary.light"
                    : "transparent",

                  color: hasActiveChild
                    ? "primary.contrastText"
                    : "text.primary",

                  "&:hover": {
                    bgcolor: hasActiveChild
                      ? "primary.main"
                      : "action.hover",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 42,
                    color: "inherit",
                  }}
                >
                  <item.icon />
                </ListItemIcon>

                <ListItemText
                  primary={
                    <Typography
                      fontWeight={600}
                      fontSize={14}
                    >
                      {item.label[language]}
                    </Typography>
                  }
                />

                {open ? (
                  <ExpandLessRoundedIcon fontSize="small" />
                ) : (
                  <ExpandMoreRoundedIcon fontSize="small" />
                )}
              </ListItemButton>

              <Collapse
                in={open}
                timeout={250}
                unmountOnExit
              >
                <List
                  disablePadding
                  sx={{
                    pl: 2,
                    pt: 0.5,
                  }}
                >
                  {item.children!.map((child) => (
                    <SidebarItem
                      key={child.id}
                      label={child.label[language]}
                      icon={child.icon}
                      active={activePath === child.path}
                      onClick={() =>
                        child.path &&
                        onNavigate?.(child.path)
                      }
                    />
                  ))}
                </List>
              </Collapse>
            </List>
          );
        }

        if (!item.path) {
  return null;
}

const path = item.path;

return (
  <SidebarItem
    key={item.id}
    label={item.label[language]}
    icon={item.icon}
    active={activePath === path}
    onClick={() => onNavigate?.(path)}
  />
);
      })}
    </List>
  );
}