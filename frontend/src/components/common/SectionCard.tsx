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
import type { SxProps, Theme } from "@mui/material";

type SectionCardProps = {
  title: string;
  children: ReactNode;
  subtitle?: string;
  action?: ReactNode;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
};

export default function SectionCard({
  title,
  subtitle,
  action,
  children,
  sx,
  contentSx,
}: SectionCardProps) {
  const theme = useTheme();

  return (
    <Card
      elevation={0}
      sx={{
  borderRadius: 6,
  border: "1px solid #E7EBF3",
  background: "#FCFCFD",
  boxShadow: "0 12px 30px rgba(15,23,42,.06)",
  transition: ".25s",

  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: "0 20px 45px rgba(15,23,42,.10)",
  },
}}
    >
      <CardContent
        sx={{
          p: 3,
          ...contentSx,
        }}
      >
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

          {action && <Box>{action}</Box>}
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        {children}
      </CardContent>
    </Card>
  );
}