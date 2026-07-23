import {
  Box,
  Button,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import EventRoundedIcon from "@mui/icons-material/EventRounded";
import EngineeringRoundedIcon from "@mui/icons-material/EngineeringRounded";

import SectionCard from "../../../components/common/SectionCard";

import type { PreventivePlan } from "../types/preventive";
import type { AppLanguage } from "../../../theme/theme";

type PlanCardProps = {
  language: AppLanguage;
  plan: PreventivePlan;
  onEdit?: (plan: PreventivePlan) => void;
};

export default function PlanCard({
  language,
  plan,
  onEdit,
}: PlanCardProps) {
  const isActive = plan.status === "Active";

  return (
    <SectionCard
      title={plan.name}
      subtitle={plan.code}
    >
      <Stack spacing={3}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Chip
            label={
              isActive
                ? language === "en"
                  ? "Active"
                  : "نشطة"
                : language === "en"
                ? "Inactive"
                : "موقفة"
            }
            color={isActive ? "success" : "default"}
          />
        </Stack>

        <Typography color="text.secondary">
          {plan.description || "-"}
        </Typography>

        <Stack
          direction="row"
          spacing={3}
          flexWrap="wrap"
          useFlexGap
        >
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <EngineeringRoundedIcon fontSize="small" />

            <Typography variant="body2">
              <strong>
                {language === "en"
                  ? "Forklift"
                  : "الرافعة"}
                :
              </strong>{" "}
              {plan.forkliftId}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
          >
            <EventRoundedIcon fontSize="small" />

            <Typography variant="body2">
              <strong>
                {language === "en"
                  ? "Next Due"
                  : "موعد الاستحقاق"}
                :
              </strong>{" "}
              {plan.nextDueDate}
            </Typography>
          </Stack>
        </Stack>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              {language === "en"
                ? "Estimated Cost"
                : "التكلفة التقديرية"}
            </Typography>

            <Typography fontWeight={700}>
              {plan.estimatedCost} SAR
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<EditRoundedIcon />}
            onClick={() => onEdit?.(plan)}
          >
            {language === "en"
              ? "Edit"
              : "تعديل"}
          </Button>
        </Stack>
      </Stack>
    </SectionCard>
  );
}