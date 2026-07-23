import { Avatar, Box, Stack, Typography } from "@mui/material";

type SidebarHeaderProps = {
  language: "ar" | "en";
};

export default function SidebarHeader({
  language,
}: SidebarHeaderProps) {
  return (
    <Box
      sx={{
        p: 2,
      }}
    >
      <Box
        sx={{
          borderRadius: 4,
          background: "linear-gradient(180deg,#0B2A55 0%, #082040 100%)",
          color: "#fff",
          p: 2.5,
          display: "flex",
          alignItems: "center",
          gap: 2,
          boxShadow: "0 12px 30px rgba(11,42,85,.25)",
        }}
      >
        <Avatar
          sx={{
            width: 56,
            height: 56,
            bgcolor: "#fff",
            color: "#0B2A55",
            fontWeight: 700,
            fontSize: 20,
          }}
        >
          OP
        </Avatar>

        <Stack spacing={0.3}>
          <Typography
            sx={{
              fontSize: 17,
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            {language === "ar"
              ? "مصنع دهانات أوسكار"
              : "Oscar Paints Factory"}
          </Typography>

          <Typography
            sx={{
              fontSize: 13,
              color: "rgba(255,255,255,.75)",
            }}
          >
            {language === "ar"
              ? "نظام إدارة التشغيل والصيانة"
              : "Operations & Maintenance System"}
          </Typography>
        </Stack>
      </Box>
    </Box>
  );
}