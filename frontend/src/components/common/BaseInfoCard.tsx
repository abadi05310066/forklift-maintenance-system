import {
  Card,
  CardContent,
  Typography,
  Stack,
} from "@mui/material";
import type { ReactNode } from "react";

type Props = {
  title: string;
  value: string | number;
  icon?: ReactNode;
};

const BaseInfoCard = ({
  title,
  value,
  icon,
}: Props) => {
  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            {title}
          </Typography>

          {icon}
        </Stack>

        <Typography
          variant="h5"
          fontWeight={700}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default BaseInfoCard ;