import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import { login } from "../../services/auth.service";

import type { AppLanguage } from "../../theme/theme";
type LoginPageProps = {
  language: AppLanguage;
  onLogin: () => void;
};

const LoginPage = ({ language, onLogin }: LoginPageProps) => {
  const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const handleLogin = async () => {
  try {
    setLoading(true);

    const result = await login(username, password);

    localStorage.setItem("token", result.accessToken);

    localStorage.setItem(
      "user",
      JSON.stringify(result.user)
    );

    onLogin();
  } catch (error) {
    alert("اسم المستخدم أو كلمة المرور غير صحيحة");
    console.error(error);
  } finally {
    setLoading(false);
  }
};
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        px: 2,
      }}
    >
      <Card sx={{ width: '100%', maxWidth: 460 }}>
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Stack spacing={2} sx={{ mb: 3, alignItems: 'center' }}>
            <Box sx={{ bgcolor: 'primary.main', color: 'white', borderRadius: '50%', p: 1.5 }}>
              <LockOutlinedIcon />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, textAlign: 'center' }}>
              {language === 'en' ? 'Welcome to OMMS' : 'مرحبًا بكم في OMMS'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
              {language === 'en'
                ? 'Secure and modern maintenance operations for your enterprise.'
                : 'عمليات صيانة آمنة وحديثة لمؤسستك.'}
            </Typography>
          </Stack>
          <Stack spacing={2}>
            <TextField
  label={language === "en" ? "Username" : "اسم المستخدم"}
  fullWidth
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>
            <TextField
  label={language === "en" ? "Password" : "كلمة المرور"}
  type="password"
  fullWidth
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>
            <Button
  variant="contained"
  size="large"
  onClick={handleLogin}
  disabled={loading}
>
              {loading
  ? (language === "en" ? "Signing in..." : "جارٍ تسجيل الدخول...")
  : (language === "en" ? "Sign in" : "تسجيل الدخول")}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
