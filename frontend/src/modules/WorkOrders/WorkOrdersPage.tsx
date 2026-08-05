import { useEffect, useMemo, useState } from "react";
import { Box } from "@mui/material";

import WorkOrdersHero from "./components/WorkOrdersHero";
import WorkOrdersToolbar from "./components/WorkOrdersToolbar";
import WorkOrdersTable from "./components/WorkOrdersTable";
import AddWorkOrderDialog from "./components/AddWorkOrderDialog";
import WorkOrdersStats from "./components/WorkOrdersStats";
import { useWorkOrderStore } from "./store/workOrderStore";
import { useAuthStore } from "../../store/authStore";
import { Permissions } from "../../types/permissions";
const WorkOrdersPage = () => {
  const [open, setOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");

  const loadWorkOrders = useWorkOrderStore(
    (state) => state.loadWorkOrders
  );

  const addWorkOrder = useWorkOrderStore(
    (state) => state.addWorkOrder
  );

  const workOrders = useWorkOrderStore(
    (state) => state.workOrders
  );
const hasPermission = useAuthStore(
  (state) => state.hasPermission
);

const canCreateWorkOrder = hasPermission(
  Permissions.CREATE_WORK_ORDER
);
  useEffect(() => {
    loadWorkOrders();
  }, [loadWorkOrders]);

  const filteredWorkOrders = useMemo(() => {
    return workOrders.filter((item) => {
      const matchSearch =
  (item.workOrderNo ?? "")
    .toLowerCase()
    .includes(search.toLowerCase()) ||
  (item.title ?? "")
    .toLowerCase()
    .includes(search.toLowerCase());
      const matchStatus =
        status === "" || item.status === status;

      const matchPriority =
        priority === "" ||
        item.priority === priority;

      return (
        matchSearch &&
        matchStatus &&
        matchPriority
      );
    });
  }, [
    workOrders,
    search,
    status,
    priority,
  ]);

  return (
    <Box sx={{ p: 3 }}>
      <WorkOrdersHero />

      <WorkOrdersStats />

      <WorkOrdersToolbar
  search={search}
  onSearchChange={setSearch}
  status={status}
  onStatusChange={setStatus}
  priority={priority}
  onPriorityChange={setPriority}
  onAdd={() => {
    if (canCreateWorkOrder) {
      setOpen(true);
    }
  }}
  canCreate={canCreateWorkOrder}
/>

      <WorkOrdersTable
        workOrders={filteredWorkOrders}
      />

      <AddWorkOrderDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={async (workOrder) => {
  try {
    await addWorkOrder(workOrder);
    setOpen(false);
  } catch (error) {
    console.error(error);
  }
}}
      />
    </Box>
  );
};

export default WorkOrdersPage;