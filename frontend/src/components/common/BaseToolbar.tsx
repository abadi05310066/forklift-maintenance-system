import { Box, Stack } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import type { ReactNode } from "react";

interface BaseToolbarProps {
  left?: ReactNode;
  right?: ReactNode;
  children?: ReactNode;
  sx?: SxProps<Theme>;
}

export default function BaseToolbar({
  left,
  right,
  children,
  sx,
}: BaseToolbarProps) {
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "stretch", md: "center" }}
      spacing={2}
      useFlexGap
      sx={{
        mb: 3,
        ...sx,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {left}
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "stretch", md: "flex-end" },
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {children}
        {right}
      </Box>
    </Stack>
  );
}