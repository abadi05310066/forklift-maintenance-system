import { useMemo, useState } from "react";
import { Box, Typography } from "@mui/material";

import { useForkliftStore } from "./store/forkliftStore";

import StatsCards from "./components/StatsCards";
import ForkliftsToolbar from "./components/ForkliftsToolbar";
import ForkliftsTable from "./components/ForkliftsTable";

const ForkliftsPage = () => {
  const forklifts = useForkliftStore(
    (state) => state.forklifts
  );

  const [search, setSearch] = useState("");

  const filteredForklifts = useMemo(() => {
    if (!search.trim()) {
      return forklifts;
    }

    const keyword = search.toLowerCase();

    return forklifts.filter((forklift) => {
      return (
        forklift.code
          .toLowerCase()
          .includes(keyword) ||
        forklift.name
          .toLowerCase()
          .includes(keyword) ||
        forklift.brand
          .toLowerCase()
          .includes(keyword) ||
        forklift.model
          .toLowerCase()
          .includes(keyword) ||
        forklift.department.includes(
          search
        )
      );
    });
  }, [forklifts, search]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography
        variant="h4"
        fontWeight={700}
        mb={3}
      >
        🚜 إدارة الرافعات الشوكية
      </Typography>

      <StatsCards />

      <Box mt={4}>
        <ForkliftsToolbar
          search={search}
          setSearch={setSearch}
        />

        <ForkliftsTable
          forklifts={filteredForklifts}
        />
      </Box>
    </Box>
  );
};

export default ForkliftsPage;