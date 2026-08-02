import { Box, Stack, Typography } from "@mui/material";
import logo from "../../../assets/logo/logo.png";

export default function LoginBrand() {
  return (
    <Stack
      spacing={0.7}
      alignItems="center"
      textAlign="center"
      mb={1.2}
    >
      <Box
  component="img"
  src={logo}
  alt="Oscar Paints Factory"
  sx={{
    width: 100,
    height: 100,
    objectFit: "contain",
    userSelect: "none",
    mb: 0.2,
    filter: "drop-shadow(0 10px 25px rgba(0,0,0,.90))",
  }}
/>

      <Typography
        sx={{
          color: "#fff",
          fontSize: {
            xs: 18,
            md: 22,
          },
          fontWeight: 700,
          lineHeight: 1.15,
        }}
      >
        مصنع دهانات أوسكار
      </Typography>

      <Typography
        sx={{
          color: "rgba(255,255,255,.72)",
          fontSize: 11,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        OSCAR PAINTS FACTORY
      </Typography>

      <Box
        sx={{
          width: 45,
          height: 2,
          borderRadius: 10,
          background:
            "linear-gradient(90deg,#6C63FF,#FF9800)",
          my: 0.3,
        }}
      />

      <Typography
        sx={{
          color: "#fff",
          fontSize: {
            xs: 15,
            md: 17,
          },
          fontWeight: 600,
        }}
      >
        النظام الإداري الموحد
      </Typography>

      <Typography
        sx={{
          color: "rgba(255,255,255,.60)",
          fontSize: 11,
        }}
      >
        جمال يدوم لأجيال
      </Typography>
    </Stack>
  );
}