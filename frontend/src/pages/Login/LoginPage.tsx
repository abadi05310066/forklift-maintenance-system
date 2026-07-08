import { Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import type { AppLanguage } from '../../theme/theme';

type LoginPageProps = {
  language: AppLanguage;
  onLogin: () => void;
};

const LoginPage = ({ language, onLogin }: LoginPageProps) => {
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
            <TextField label={language === 'en' ? 'Email address' : 'عنوان البريد'} fullWidth />
            <TextField label={language === 'en' ? 'Password' : 'كلمة المرور'} type="password" fullWidth />
            <Button variant="contained" size="large" onClick={onLogin}>
              {language === 'en' ? 'Sign in' : 'تسجيل الدخول'}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;
