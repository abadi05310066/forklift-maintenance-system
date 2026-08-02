import { useState } from "react";
import {
  Button,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import MaintenanceStats from "../components/MaintenanceStats";
import MaintenanceToolbar from "../components/MaintenanceToolbar";
import MaintenanceTable from "../components/MaintenanceTable";

import AddMaintenanceDialog from "../dialogs/AddMaintenanceDialog";
import EditMaintenanceDialog from "../dialogs/EditMaintenanceDialog";
import MaintenanceDetailsDialog from "../dialogs/MaintenanceDetailsDialog";
import DeleteMaintenanceDialog from "../dialogs/DeleteMaintenanceDialog";
import { useMaintenanceStore } from "../store/maintenanceStore";
import type { Maintenance } from "../store/maintenanceStore";

const MaintenanceListPage = () => {
  const deleteMaintenance = useMaintenanceStore(
    (state) => state.deleteMaintenance
  );

  const [openAddDialog, setOpenAddDialog] =
    useState(false);

  const [openEditDialog, setOpenEditDialog] =
    useState(false);

  const [openDetailsDialog, setOpenDetailsDialog] =
    useState(false);

  const [openDeleteDialog, setOpenDeleteDialog] =
    useState(false);

  const [selectedMaintenance, setSelectedMaintenance] =
    useState<Maintenance | null>(null);

  const handleDelete = () => {
    if (!selectedMaintenance) return;

    deleteMaintenance(selectedMaintenance.id);

    setOpenDeleteDialog(false);
    setSelectedMaintenance(null);
  };

  return (
    <Stack spacing={3}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <div>
          <Typography
            variant="h4"
            fontWeight={700}
          >
            أوامر الصيانة
          </Typography>

          <Typography color="text.secondary">
            إدارة جميع أوامر الصيانة بالمصنع
          </Typography>
        </div>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenAddDialog(true)}
        >
          إضافة أمر صيانة
        </Button>
      </Stack>

      <MaintenanceStats />

      <MaintenanceToolbar />

      <MaintenanceTable
        onView={(maintenance) => {
          setSelectedMaintenance(maintenance);
          setOpenDetailsDialog(true);
        }}
        onEdit={(maintenance) => {
          setSelectedMaintenance(maintenance);
          setOpenEditDialog(true);
        }}
        onDelete={(maintenance) => {
          setSelectedMaintenance(maintenance);
          setOpenDeleteDialog(true);
        }}
      />

      <AddMaintenanceDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
      />

      <EditMaintenanceDialog
        open={openEditDialog}
        maintenance={selectedMaintenance}
        onClose={() => {
          setOpenEditDialog(false);
          setSelectedMaintenance(null);
        }}
      />

      <MaintenanceDetailsDialog
        open={openDetailsDialog}
        maintenance={selectedMaintenance}
        onClose={() => {
          setOpenDetailsDialog(false);
          setSelectedMaintenance(null);
        }}
      />

      <DeleteMaintenanceDialog
        open={openDeleteDialog}
        onClose={() => {
          setOpenDeleteDialog(false);
          setSelectedMaintenance(null);
        }}
        onConfirm={handleDelete}
      />
    </Stack>
  );
};

export default MaintenanceListPage;