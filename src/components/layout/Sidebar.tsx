import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import PersonIcon from "@mui/icons-material/Person";

const menuItems = [
  { label: "Dashboard", icon: <DashboardOutlinedIcon /> },
  { label: "Wings & Flats", icon: <ApartmentOutlinedIcon />, active: true },
  { label: "Members & Owners", icon: <GroupsOutlinedIcon /> },
  { label: "Tenants & NOCs", icon: <DescriptionOutlinedIcon /> },
  { label: "Parking & Vehicles", icon: <DirectionsCarOutlinedIcon /> },
  { label: "Document Vault", icon: <FolderOutlinedIcon /> },
  { label: "Statutory Reports", icon: <AssessmentOutlinedIcon /> },
];

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 205,
        minWidth: 205,
        height: "100vh",
        bgcolor: "#fff",
        borderRight: "1px solid #E2E8F0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Society selector */}
      <Box sx={{ p: 1.5, borderBottom: "1px solid #E2E8F0" }}>
        <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
          Vasant Vihar CHS
        </Typography>

        <Typography sx={{ fontSize: 9, color: "text.secondary" }}>
          REG-MUM-CHS-2018-984
        </Typography>
      </Box>

      <Box sx={{ px: 1.5, pt: 2, pb: 0.5 }}>
        <Typography
          sx={{
            fontSize: 9,
            color: "primary.main",
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          REGISTRY OPERATIONS
        </Typography>
      </Box>

      {/* Navigation */}
      <List dense sx={{ px: 1, py: 0.5 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.label}
            selected={item.active}
            sx={{
              minHeight: 34,
              px: 1,
              mb: 0.3,
              borderRadius: 1,
              "&.Mui-selected": {
                bgcolor: "#E5F1FF",
                borderLeft: "2px solid #1746D1",
                "&:hover": { bgcolor: "#E5F1FF" },
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 27,
                color: item.active ? "primary.main" : "#526174",
                "& svg": { fontSize: 17 },
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: item.active ? 600 : 400,
                    color: "#263449",
                  }}
                >
                  {item.label}
                </Typography>
              }
              disableTypography
            />
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      {/* User profile */}
      <Divider />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          p: 1.5,
          gap: 1,
        }}
      >
        <PersonIcon
          sx={{
            bgcolor: "#103AA8",
            color: "#fff",
            borderRadius: "50%",
            p: 0.5,
            fontSize: 25,
          }}
        />

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography sx={{ fontSize: 10, fontWeight: 600 }}>
            Rajesh Sharma
          </Typography>
          <Typography
            color="success.main"
            sx={{
              fontSize: 8,
              border: "1px solid #86EFAC",
              bgcolor: "#DCFCE7",
              px: 0.5,
              width: "fit-content",
              mt: 0.3,
            }}
          >
            ESTATE MANAGER
          </Typography>
        </Box>

        <SettingsOutlinedIcon sx={{ fontSize: 16, color: "#64748B" }} />
      </Box>
    </Box>
  );
}
