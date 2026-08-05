import {
  Stack,
} from "@mui/material";
import { useEffect } from "react";

import DashboardHero from "./components/DashboardHero";
import DashboardBody from "./components/DashboardBody";

import { useForkliftStore } from "../Forklifts/store/forkliftStore";
import { useWorkOrderStore } from "../WorkOrders/store/workOrderStore";

import type { AppLanguage } from "../../theme/theme";

type DashboardPageProps = {
  language: AppLanguage;
};

export default function DashboardPage({
  language,
}: DashboardPageProps) {

  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );

  const loadForklifts = useForkliftStore(
    (state) => state.loadForklifts
  );

  const workOrders = useWorkOrderStore(
    (state) => state.workOrders
  );

  const loadWorkOrders = useWorkOrderStore(
    (state) => state.loadWorkOrders
  );

  useEffect(() => {
    loadForklifts();
    loadWorkOrders();
  }, [loadForklifts, loadWorkOrders]);

  return (

    <Stack spacing={2}>

      <DashboardHero
        language={language}
      />

      <DashboardBody
        language={language}
        forklifts={forklifts}
        workOrders={workOrders}
      />

    </Stack>

  );

}