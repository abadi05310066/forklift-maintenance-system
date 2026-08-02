import { OscarShadow } from "./oscar";

export const shadows = [
  "none",
  OscarShadow.xs,
  OscarShadow.sm,
  OscarShadow.card,
  OscarShadow.hover,
  OscarShadow.dialog,
  OscarShadow.floating,
  OscarShadow.button,
  ...Array(17).fill(OscarShadow.card),
] as const;