import { useState } from "react";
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
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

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

          return (
            <div key={item.id}>
              <ListItemButton
                onClick={() => toggleSection(item.id)}
                sx={{
                  height: 54,
                  borderRadius: 3,
                  mb: 1,
                }}
              >
                <ListItemIcon sx={{ minWidth: 42 }}>
                  <item.icon />
                </ListItemIcon>

                <ListItemText
                  primary={
                    <Typography fontWeight={600}>
                      {item.label[language]}
                    </Typography>
                  }
                />

                {open ? (
                  <ExpandLessRoundedIcon />
                ) : (
                  <ExpandMoreRoundedIcon />
                )}
              </ListItemButton>

              <Collapse in={open} timeout="auto" unmountOnExit>
                <List disablePadding sx={{ pl: 2 }}>
                  {item.children!.map((child) => (
                    <SidebarItem
                      key={child.id}
                      label={child.label[language]}
                      icon={child.icon}
                      active={activePath === child.path}
                      onClick={() => child.path && onNavigate?.(child.path)}
                    />
                  ))}
                </List>
              </Collapse>
            </div>
          );
        }

        if (!item.path) {
          return null;
        }

        return (
          <SidebarItem
            key={item.id}
            label={item.label[language]}
            icon={item.icon}
            active={activePath === item.path}
            onClick={() => onNavigate?.(item.path!)}
          />
        );
      })}
    </List>
  );
}