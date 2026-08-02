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

import ForkliftHeader from "./components/ForkliftHeader";
import ForkliftActionButtons from "./components/ForkliftActionButtons";

import OverviewTab from "./components/OverviewTab";
import SpecificationsTab from "./components/SpecificationsTab";
import MaintenanceTab from "./components/MaintenanceTab";
import WorkOrdersTab from "./components/WorkOrdersTab";
import CostsTab from "./components/CostsTab";
import DocumentsTab from "./components/DocumentsTab";
import PhotosTab from "./components/PhotosTab";
import TimelineTab from "./components/TimelineTab";

import EditForkliftDialog from "./components/EditForkliftDialog";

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
            <Tab label="التكاليف" />
            <Tab label="الوثائق" />
            <Tab label="الصور" />
            <Tab label="السجل الزمني" />
          </Tabs>

          <Divider sx={{ mb: 3 }} />
                  {tab === 0 && (
          <OverviewTab forklift={forklift} />
        )}

        {tab === 1 && (
          <SpecificationsTab forklift={forklift} />
        )}

        {tab === 2 && <MaintenanceTab />}

        {tab === 3 && <WorkOrdersTab />}

        {tab === 4 && (
          <CostsTab />
        )}

        {tab === 5 && <DocumentsTab />}

        {tab === 6 && <PhotosTab />}

        {tab === 7 && <TimelineTab />}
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