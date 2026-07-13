import { useState } from "react";
import { Box } from "@mui/material";

import PageHeader from "../../components/layout/PageHeader";

import WorkOrdersToolbar from "./components/WorkOrdersToolbar";
import WorkOrdersTable from "./components/WorkOrdersTable";
import AddWorkOrderDialog from "./components/AddWorkOrderDialog";

import { useWorkOrderStore } from "./store/workOrderStore";

import type { WorkOrder } from "./types/workOrder";

const WorkOrdersPage = () => {
  const [open, setOpen] = useState(false);

  const addWorkOrder = useWorkOrderStore(
    (state) => state.addWorkOrder
  );

  return (
    <Box sx={{ p: 3 }}>
      <PageHeader
        title="🔧 أوامر الصيانة"
        subtitle="إدارة أوامر الصيانة الخاصة بالرافعات الشوكية"
      />

      <WorkOrdersToolbar
        onAdd={() => setOpen(true)}
      />

      <WorkOrdersTable />

      <AddWorkOrderDialog
        open={open}
        onClose={() => setOpen(false)}
        onSave={(workOrder: WorkOrder) =>
          addWorkOrder(workOrder)
        }
      />
    </Box>
  );
};

export default WorkOrdersPage;