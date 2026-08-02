import { Box } from "@mui/material";
import background from "../../../assets/login/background.webp";
import overlay from "../../../assets/login/overlay.png";
import purpleGlow from "../../../assets/login/purple-glow.png";
import orangeGlow from "../../../assets/login/orange-glow.png";
import halftone from "../../../assets/login/halftone.svg";

export default function LoginBackground() {
  return (
    <>
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: -10,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: `url(${overlay})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.45,
          zIndex: -9,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          top: "-10%",
          left: "-10%",
          width: 700,
          height: 700,
          backgroundImage: `url(${purpleGlow})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.55,
          filter: "blur(10px)",
          pointerEvents: "none",
          zIndex: -8,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          bottom: "-15%",
          right: "-10%",
          width: 700,
          height: 700,
          backgroundImage: `url(${orangeGlow})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "contain",
          opacity: 0.55,
          filter: "blur(10px)",
          pointerEvents: "none",
          zIndex: -8,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          inset: 0,
          backgroundImage: `url(${halftone})`,
          backgroundRepeat: "repeat",
          opacity: 0.05,
          mixBlendMode: "soft-light",
          pointerEvents: "none",
          zIndex: -7,
        }}
      />

      <Box
        sx={{
          position: "fixed",
          inset: 0,
          background:
            "linear-gradient(rgba(9,12,26,.35), rgba(9,12,26,.55))",
          zIndex: -6,
        }}
      />
    </>
  );
}