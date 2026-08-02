import {
  createTheme,
  responsiveFontSizes,
} from "@mui/material/styles";

import { palette } from "./palette";
import { typography } from "./typography";
import { shape } from "./shape";
import { shadows } from "./shadows";
import { components } from "./components";

export type AppLanguage = "en" | "ar";

export const getAppTheme = (
  direction: "ltr" | "rtl"
) =>
  responsiveFontSizes(
    createTheme({
      direction,

      palette,

      typography,

      shape,

      shadows: shadows as any,

      components,
    })
  );