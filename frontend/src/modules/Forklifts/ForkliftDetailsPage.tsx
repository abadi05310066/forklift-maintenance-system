import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Box,
  Divider,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import PageContainer from "../../components/page/PageContainer";
import SectionCard from "../../components/common/SectionCard";

import { useForkliftStore } from "./store/forkliftStore";

import ForkliftHeader from "./components/details/ForkliftHeader";

import OverviewTab from "./components/details/OverviewTab";
import SpecificationsTab from "./components/details/SpecificationsTab";
import MaintenanceTab from "./components/details/MaintenanceTab";
import WorkOrdersTab from "./components/details/WorkOrdersTab";
import TimelineTab from "./components/details/TimelineTab";
import PhotosTab from "./components/details/PhotosTab";
import DocumentsTab from "./components/details/DocumentsTab";
import CostsTab from "./components/details/CostsTab";

import ForkliftActionButtons from "./components/ForkliftActionButtons";
import EditForkliftDialog from "./components/dialogs/EditForkliftDialog";

export default function ForkliftDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [tab, setTab] = useState(0);
  const [editOpen, setEditOpen] = useState(false);

  const updateForklift = useForkliftStore(
    (state) => state.updateForklift
  );

  const forklift = useForkliftStore((state) =>
    state.getForkliftById(Number(id))
  );

  if (!forklift) {
    return (
      <PageContainer>
        <Typography variant="h5">
          الرافعة غير موجودة
        </Typography>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Stack spacing={4}>
        <Box
          display="flex"
          flexDirection={{
            xs: "column",
            xl: "row",
          }}
          gap={3}
        >
          <Box flex={1}>
            <ForkliftHeader forklift={forklift} />
          </Box>

          <ForkliftActionButtons
            onBack={() => navigate(-1)}
            onEdit={() => setEditOpen(true)}
            onMaintenance={() => {}}
            onWorkOrder={() => {}}
          />
        </Box>

        <SectionCard title="تفاصيل الرافعة">
          <Tabs
            value={tab}
            onChange={(_, value) => setTab(value)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="نظرة عامة" />
            <Tab label="المواصفات" />
            <Tab label="الصيانة" />
            <Tab label="أوامر العمل" />
            <Tab label="السجل الزمني" />
            <Tab label="الصور" />
            <Tab label="الوثائق" />
            <Tab label="التكاليف" />
          </Tabs>

          <Divider sx={{ mb: 3 }} />

          {tab === 0 && (
            <OverviewTab forklift={forklift} />
          )}

          {tab === 1 && (
            <SpecificationsTab forklift={forklift} />
          )}

          {tab === 2 && (
            <MaintenanceTab />
          )}

          {tab === 3 && (
            <WorkOrdersTab />
          )}

          {tab === 4 && (
            <TimelineTab />
          )}

          {tab === 5 && (
            <PhotosTab />
          )}

          {tab === 6 && (
            <DocumentsTab />
          )}

          {tab === 7 && (
            <CostsTab />
          )}
        </SectionCard>

        <EditForkliftDialog
          open={editOpen}
          forklift={forklift}
          onClose={() => setEditOpen(false)}
          onSave={async (updatedForklift) => {
            await updateForklift(
              forklift.id,
              updatedForklift
            );

            setEditOpen(false);
          }}
        />
      </Stack>
    </PageContainer>
  );
}