import { useState } from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Header from "./Header";

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Header onMenuClick={() => setMobileOpen(true)} />

        <Box
          sx={{
            minHeight: "calc(100vh - 72px)",
            p: { xs: 2, sm: 3, lg: 4 },
            maxWidth: 1800,
            mx: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>

      {/* Desktop sidebar toggle */}
      <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
        <IconButton
          onClick={() => setCollapsed(!collapsed)}
          sx={{
            display: { xs: "none", md: "flex" },
            position: "fixed",
            bottom: 24,
            left: collapsed ? 60 : 244,
            zIndex: 1200,
            width: 30,
            height: 30,
            bgcolor: "#fff",
            border: "1px solid #EAECF0",
            transition: "left 0.2s ease",
            "&:hover": { bgcolor: "#F7F8FA" },
          }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}

export default AppLayout;
