import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import PrecisionManufacturingRoundedIcon from "@mui/icons-material/PrecisionManufacturingRounded";
import BuildCircleRoundedIcon from "@mui/icons-material/BuildCircleRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import PeopleRoundedIcon from "@mui/icons-material/PeopleRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import ConstructionRoundedIcon from "@mui/icons-material/ConstructionRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";

import type { SvgIconComponent } from "@mui/icons-material";
import type { Permission } from "../../../types/permissions";
import { Permissions } from "../../../types/permissions";

export type NavigationLabel = {
  ar: string;
  en: string;
};

export type NavigationItem = {
  id: string;
  label: NavigationLabel;
  icon: SvgIconComponent;
  path?: string;

  permission?: Permission;

  children?: NavigationItem[];
};

export const navigation: NavigationItem[] = [
  {
    id: "dashboard",
    label: {
      ar: "لوحة التحكم",
      en: "Dashboard",
    },
    icon: DashboardRoundedIcon,
    path: "/dashboard",
    permission: Permissions.VIEW_DASHBOARD,
  },

  {
    id: "forklifts",
    label: {
      ar: "الرافعات الشوكية",
      en: "Forklifts",
    },
    icon: PrecisionManufacturingRoundedIcon,
    permission: Permissions.VIEW_FORKLIFTS,

    children: [
      {
        id: "forklifts-list",
        label: {
          ar: "جميع الرافعات",
          en: "All Forklifts",
        },
        icon: PrecisionManufacturingRoundedIcon,
        path: "/forklifts",
        permission: Permissions.VIEW_FORKLIFTS,
      },
    ],
  },

  {
    id: "maintenance",
    label: {
      ar: "الصيانة",
      en: "Maintenance",
    },
    icon: BuildCircleRoundedIcon,
    permission: Permissions.VIEW_MAINTENANCE,

    children: [
      {
        id: "work-orders",
        label: {
          ar: "أوامر العمل",
          en: "Work Orders",
        },
        icon: AssignmentRoundedIcon,
        path: "/workorders",
        permission: Permissions.VIEW_WORK_ORDERS,
      },

      {
        id: "preventive",
        label: {
          ar: "الصيانة الوقائية",
          en: "Preventive Maintenance",
        },
        icon: ScheduleRoundedIcon,
        path: "/preventive-maintenance",
        permission: Permissions.VIEW_MAINTENANCE,
      },
    ],
  },

  {
    id: "inventory",
    label: {
      ar: "المخزون",
      en: "Inventory",
    },
    icon: Inventory2RoundedIcon,
  },

  {
    id: "reports",
    label: {
      ar: "التقارير",
      en: "Reports",
    },
    icon: AssessmentRoundedIcon,
    path: "/reports",
    permission: Permissions.VIEW_REPORTS,
  },

  {
    id: "settings",
    label: {
      ar: "الإعدادات",
      en: "Settings",
    },
    icon: SettingsRoundedIcon,
    permission: Permissions.VIEW_SETTINGS,

    children: [
      {
        id: "users",
        label: {
          ar: "إدارة المستخدمين",
          en: "Users",
        },
        icon: PeopleRoundedIcon,
        path: "/users",
        permission: Permissions.VIEW_USERS,
      },

      {
        id: "roles",
        label: {
          ar: "الصلاحيات",
          en: "Roles",
        },
        icon: ConstructionRoundedIcon,
        permission: Permissions.VIEW_SETTINGS,
      },
    ],
  },
];