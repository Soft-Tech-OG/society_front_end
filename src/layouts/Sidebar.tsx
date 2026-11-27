import {
  Box,
  Typography,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";
import {
  LayoutDashboard,
  Building2,
  Users,
  FolderLock,
  CarFront,
  Wallet,
  ClipboardList,
  Megaphone,
  ShieldCheck,
  CalendarDays,
  Settings,
  ChevronDown,
  X,
  FileText,
  UserRound,
  ParkingSquare,
  Receipt,
  ChartNoAxesCombined,
  UserCog,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";

const navigation = [
  {
    title: "OVERVIEW",
    items: [{ label: "Dashboard", path: "/", icon: LayoutDashboard }],
  },
  {
    title: "SOCIETY STRUCTURE",
    items: [
      { label: "Society Profile", path: "/society", icon: Building2 },
      { label: "Wings & Buildings", path: "/wings", icon: Building2 },
      { label: "Floors & Flats", path: "/flats", icon: Building2 },
    ],
  },
  {
    title: "PEOPLE & ASSETS",
    items: [
      { label: "Owners", path: "/owners", icon: Users },
      { label: "Tenants", path: "/tenants", icon: UserRound },
      { label: "Parking", path: "/parking", icon: ParkingSquare },
      { label: "Vehicles", path: "/vehicles", icon: CarFront },
    ],
  },
  {
    title: "DOCUMENT MANAGEMENT",
    items: [
      { label: "Document Vault", path: "/documents", icon: FolderLock },
      {
        label: "Society Documents",
        path: "/society-documents",
        icon: FileText,
      },
    ],
  },
  {
    title: "FINANCE & OPERATIONS",
    items: [
      { label: "Maintenance", path: "/maintenance", icon: Wallet },
      { label: "Payments", path: "/payments", icon: Receipt },
      { label: "Expenses", path: "/expenses", icon: ChartNoAxesCombined },
      { label: "Complaints", path: "/complaints", icon: ClipboardList },
      { label: "Announcements", path: "/announcements", icon: Megaphone },
      { label: "Visitors", path: "/visitors", icon: ShieldCheck },
      { label: "Amenities", path: "/amenities", icon: CalendarDays },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      { label: "Users & Roles", path: "/users", icon: UserCog },
      { label: "Reports", path: "/reports", icon: ChartNoAxesCombined },
      { label: "Settings", path: "/settings", icon: Settings },
    ],
  },
];

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}

function Sidebar({ collapsed, mobileOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const [society, setSociety] = useState("green-valley");

  const content = (
    <Box
      sx={{
        width: collapsed ? 76 : 260,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: "#fff",
        transition: "width 0.2s ease",
      }}
    >
      {/* Brand */}
      <Box
        sx={{
          height: 72,
          px: 2.5,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            bgcolor: "#5965D8",
            display: "grid",
            placeItems: "center",
            color: "#fff",
            flexShrink: 0,
          }}
        >
          <Building2 size={20} />
        </Box>

        {!collapsed && (
          <Typography sx={{ fontWeight: 700, fontSize: 19 }}>
            SocietyOS
          </Typography>
        )}

        <Box sx={{ flex: 1 }} />

        {mobileOpen && (
          <IconButton onClick={onClose}>
            <X size={19} />
          </IconButton>
        )}
      </Box>

      <Divider />

      {/* Society selector */}
      {!collapsed && (
        <Box sx={{ px: 2, py: 2 }}>
          <Typography
            sx={{
              fontSize: 10,
              fontWeight: 700,
              color: "text.secondary",
              mb: 1,
            }}
          >
            YOUR SOCIETY
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
            <Building2 size={20} color="#5965D8" />

            <Typography sx={{ fontSize: 13, fontWeight: 600 }}>
              Green Valley Residency
            </Typography>
          </Box>
        </Box>
      )}

      {/* Navigation */}
      <Box sx={{ flex: 1, overflow: "auto", px: 1.5, py: 1 }}>
        {navigation.map((group) => (
          <Box key={group.title} sx={{ mb: 2 }}>
            {!collapsed && (
              <Typography
                sx={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "#98A0AE",
                  px: 1.5,
                  mb: 1,
                }}
              >
                {group.title}
              </Typography>
            )}

            <List disablePadding>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.path;

                return (
                  <ListItemButton
                    key={item.path}
                    component={NavLink}
                    to={item.path}
                    onClick={onClose}
                    title={collapsed ? item.label : undefined}
                    sx={{
                      minHeight: 42,
                      borderRadius: 2,
                      mb: 0.5,
                      px: 1.5,
                      color: active ? "#5965D8" : "#697386",
                      bgcolor: active ? "#EEF0FF" : "transparent",
                      "&:hover": {
                        bgcolor: active ? "#EEF0FF" : "#F7F8FA",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: collapsed ? 0 : 36,
                        color: "inherit",
                      }}
                    >
                      <Icon size={18} />
                    </ListItemIcon>

                    {!collapsed && (
                      <ListItemText
                        primary={
                          <Typography
                            sx={{
                              fontSize: 12.5,
                              fontWeight: active ? 600 : 500,
                            }}
                          >
                            {item.label}
                          </Typography>
                        }
                      />
                    )}
                  </ListItemButton>
                );
              })}
            </List>
          </Box>
        ))}
      </Box>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          width: collapsed ? 76 : 260,
          flexShrink: 0,
          height: "100vh",
          position: "sticky",
          top: 0,
          borderRight: "1px solid #EAECF0",
        }}
      >
        {content}
      </Box>

      {mobileOpen && (
        <Box
          onClick={onClose}
          sx={{
            display: { xs: "block", md: "none" },
            position: "fixed",
            inset: 0,
            zIndex: 1300,
            bgcolor: "rgba(0,0,0,0.35)",
          }}
        >
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{ width: 280, height: "100%", boxShadow: 4 }}
          >
            {content}
          </Box>
        </Box>
      )}
    </>
  );
}

export default Sidebar;
