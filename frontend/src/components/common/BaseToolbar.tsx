import { Box, Stack } from "@mui/material";
import type { ReactNode } from "react";

interface BaseToolbarProps {
  left?: ReactNode;
  right?: ReactNode;
  children?: ReactNode;
}

export default function BaseToolbar({
  left,
  right,
  children,
}: BaseToolbarProps) {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={2}
      mb={3}
      flexWrap="wrap"
      useFlexGap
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