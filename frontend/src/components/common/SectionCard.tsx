import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import type { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  children: ReactNode;
  subtitle?: string;
  action?: ReactNode;
};

export default function SectionCard({
  title,
  subtitle,
  action,
  children,
}: SectionCardProps) {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 4,
        border: `1px solid ${theme.palette.divider}`,
        overflow: "hidden",
        transition: "all .25s ease",

        "&:hover": {
          boxShadow: "0 12px 28px rgba(15,23,42,.06)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={2}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              {title}
            </Typography>

            {subtitle && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          {action}
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        {children}
      </CardContent>
    </Card>
  );
}