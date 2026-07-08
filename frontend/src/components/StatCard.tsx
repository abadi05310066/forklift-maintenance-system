import { Box, Card, CardContent, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type StatCardProps = {
  title: string;
  value: string;
  detail: string;
  icon: ReactNode;
};

const StatCard = ({ title, value, detail, icon }: StatCardProps) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Box color="primary.main">{icon}</Box>
        </Box>
        <Typography variant="h4" color="text.primary" sx={{ fontWeight: 700 }}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {detail}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default StatCard;
