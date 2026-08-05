import { Box } from "@mui/material";

import type { AppLanguage } from "../../theme/theme";

import LoginBackground from "./components/LoginBackground";
import LoginLayout from "./components/LoginLayout";
import LoginBrand from "./components/LoginBrand";
import LoginForm from "./components/LoginForm";
import LoginFooter from "./components/LoginFooter";

type LoginPageProps = {
  language: AppLanguage;
  onLogin: (
    username: string,
    password: string
  ) => Promise<void>;
};

export default function LoginPage({
  language,
  onLogin,
}: LoginPageProps) {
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

          <LoginForm
            language={language}
            onLogin={onLogin}
          />

          <LoginFooter />
        </LoginLayout>
      </Box>
    </>
  );
}