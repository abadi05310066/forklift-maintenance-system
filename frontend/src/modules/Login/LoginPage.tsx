import { Box } from "@mui/material";

import LoginBackground from "./components/LoginBackground";
import LoginLayout from "./components/LoginLayout";
import LoginBrand from "./components/LoginBrand";
import LoginForm from "./components/LoginForm";
import LoginFooter from "./components/LoginFooter";

export default function LoginPage() {
  return (
    <>
      <LoginBackground />

      <Box
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <LoginLayout>
          <LoginBrand />

          <LoginForm />

          <LoginFooter />
        </LoginLayout>
      </Box>
    </>
  );
}