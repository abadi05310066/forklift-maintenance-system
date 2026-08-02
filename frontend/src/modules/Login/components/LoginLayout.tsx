import { Box, Container, Paper } from "@mui/material";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function LoginLayout({ children }: Props) {
  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: {
          xs: 2,
          md: 4,
        },
        py: 3,
        position: "relative",
        zIndex: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 540,

          borderRadius: 5,

          px: {
            xs: 3,
            md: 5,
          },

          py: {
            xs: 2.5,
            md: 3,
          },

          background: "rgba(15,18,40,.20)",

          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",

          border: "1px solid rgba(255,255,255,.12)",

          boxShadow:
            "0 25px 60px rgba(0,0,0,.35)",

          overflow: "hidden",

          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg,rgba(255,255,255,.05),transparent 40%)",
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 2,
          }}
        >
          {children}
        </Box>
      </Paper>
    </Container>
  );
}