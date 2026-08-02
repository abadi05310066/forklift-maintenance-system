import { Card, CardContent, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

const StatCard = ({
  title,
  value,
  icon,
}: StatCardProps) => {
  return (
    <Card elevation={2}>
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <div>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
            >
              {value}
            </Typography>
          </div>

          {icon}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default StatCard;