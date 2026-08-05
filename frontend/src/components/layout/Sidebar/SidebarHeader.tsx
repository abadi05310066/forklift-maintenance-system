import { Box, Typography } from "@mui/material";
import logo from "../../../assets/logo/logo.png";

type SidebarHeaderProps = {
  language: "ar" | "en";
};

export default function SidebarHeader({ language }: SidebarHeaderProps) {
  return (
    <Box
      sx={{
        px: 3,
        pt: 4,
        pb: 3,
        textAlign: "center",
        position: "relative",
        zIndex: 2,
      }}
    >
      {/* الإطار الخارجي المتدرج */}
      <Box
        sx={{
          width: 96,
          height: 96,
          mx: "auto",
          mb: 2,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #7C3AED, #F97316)",
          p: "3px",
          boxShadow: "0 12px 30px rgba(124, 58, 237, 0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* الحاوية الدائرية الداخلية */}
        <Box
          sx={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            bgcolor: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* الصورة مالئة للدائرة تماماً */}
          <Box
            component="img"
            src={logo}
            alt="Oscar Paints"
            sx={{
              width: "210%",
              height: "210%",
              maxWidth: "none",
              maxHeight: "none",
              objectFit: "cover",
            }}
          />
        </Box>
      </Box>

      <Typography
        sx={{
          fontWeight: 800,
          fontSize: 22,
          lineHeight: 1.25,
          color: "#fff",
        }}
      >
        {language === "ar"
          ? "مصنع دهانات أوسكار"
          : "Oscar Paints Factory"}
      </Typography>

      <Typography
        sx={{
          mt: 0.8,
          color: "rgba(255,255,255,.65)",
          fontSize: 11,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        OSCAR PAINTS FACTORY
      </Typography>

      <Box
        sx={{
          width: 86,
          height: 3,
          borderRadius: 50,
          mx: "auto",
          mt: 2,
          background: "linear-gradient(90deg, #7C3AED, #F97316)",
          boxShadow: "0 4px 12px rgba(124, 58, 237, 0.35)",
        }}
      />
    </Box>
  );
}