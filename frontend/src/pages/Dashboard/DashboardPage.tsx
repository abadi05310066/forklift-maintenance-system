import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import FactoryRoundedIcon from '@mui/icons-material/FactoryRounded';
import BuildRoundedIcon from '@mui/icons-material/BuildRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import WarningRoundedIcon from '@mui/icons-material/WarningRounded';
import StatCard from '../../components/StatCard';
import type { AppLanguage } from '../../theme/theme';

type DashboardPageProps = {
  language: AppLanguage;
};

const DashboardPage = ({ language }: DashboardPageProps) => {
  const stats = [
    {
      title: language === 'en' ? 'Active forklifts' : 'المناولة النشطة',
      value: '24',
      detail: language === 'en' ? 'Across 3 depots' : 'في 3 مستودعات',
      icon: <FactoryRoundedIcon />, 
    },
    {
      title: language === 'en' ? 'Open work orders' : 'أوامر العمل المفتوحة',
      value: '11',
      detail: language === 'en' ? '2 urgent requests' : 'طلبان عاجلان',
      icon: <BuildRoundedIcon />, 
    },
    {
      title: language === 'en' ? 'Preventive completion' : 'إكمال الوقائي',
      value: '87%',
      detail: language === 'en' ? 'This month' : 'هذا الشهر',
      icon: <TimelineRoundedIcon />, 
    },
    {
      title: language === 'en' ? 'Critical alerts' : 'تنبيهات حرجة',
      value: '3',
      detail: language === 'en' ? 'Requires review' : 'تحتاج مراجعة',
      icon: <WarningRoundedIcon />, 
    },
  ];

  return (
    <Stack spacing={3}>
      <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="overline" sx={{ opacity: 0.8 }}>
          {language === 'en' ? 'Operations overview' : 'نظرة عامة على العمليات'}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
          {language === 'en' ? 'Oscar Maintenance Management System' : 'نظام أوسكار لإدارة الصيانة'}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1, maxWidth: 680, opacity: 0.95 }}>
          {language === 'en'
            ? 'Track fleet health, schedule maintenance, and improve uptime across every site.'
            : 'تابع صحة الأسطول، وخصص الصيانة، وحسّن وقت التشغيل في كل موقع.'}
        </Typography>
      </Paper>
      <Grid container spacing={2.5}>
        {stats.map((stat) => (
          <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={stat.title}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {language === 'en' ? 'Maintenance schedule' : 'جدول الصيانة'}
            </Typography>
            <Box sx={{ bgcolor: 'background.default', borderRadius: 3, p: 2 }}>
              <Typography color="text.secondary">
                {language === 'en'
                  ? 'Planned inspections and preventive tasks are aligned with your service calendar.'
                  : 'تتم مواءمة التفتيشات المجدولة والمهام الوقائية مع تقويم الخدمة الخاص بك.'}
              </Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {language === 'en' ? 'Service alerts' : 'تنبيهات الخدمة'}
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ bgcolor: 'background.default', borderRadius: 2, p: 2 }}>
                <Typography sx={{ fontWeight: 600 }}>Forklift F-102</Typography>
                <Typography variant="body2" color="text.secondary">
                  {language === 'en' ? 'Battery replacement due tomorrow' : 'استبدال البطارية غدًا'}
                </Typography>
              </Box>
              <Box sx={{ bgcolor: 'background.default', borderRadius: 2, p: 2 }}>
                <Typography sx={{ fontWeight: 600 }}>Forklift F-118</Typography>
                <Typography variant="body2" color="text.secondary">
                  {language === 'en' ? 'Brake inspection overdue' : 'فحص الفرامل متأخر'}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default DashboardPage;
