import { Box, Button, Typography } from "@mui/material";
import { Plus, Download } from "lucide-react";

function DashboardHeader() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
        flexWrap: "wrap",
        gap: 2,
      }}
    >
      <Box>
        <Typography variant="h4">Dashboard</Typography>
        <Typography color="text.secondary" sx={{ fontSize: 13, mt: 0.5 }}>
          Welcome back! Here's what's happening in your society.
        </Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          variant="outlined"
          startIcon={<Download size={16} />}
          sx={{ borderColor: "divider", color: "text.primary" }}
        >
          Export
        </Button>

        <Button variant="contained" startIcon={<Plus size={17} />}>
          Create New
        </Button>
      </Box>
    </Box>
  );
}

export default DashboardHeader;
