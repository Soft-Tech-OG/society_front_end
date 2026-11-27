import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Avatar,
  Typography,
  Badge,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";

import { Search, Bell, Menu as MenuIcon, ChevronDown } from "lucide-react";

import { useState } from "react";

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        borderBottom: "1px solid #EAECF0",
        bgcolor: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
      }}
    >
      <Toolbar sx={{ minHeight: "72px !important", px: { xs: 2, md: 3 } }}>
        <IconButton
          onClick={onMenuClick}
          sx={{ display: { xs: "flex", md: "none" }, mr: 1 }}
        >
          <MenuIcon size={21} />
        </IconButton>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            bgcolor: "#F7F8FA",
            px: 1.5,
            py: 0.7,
            borderRadius: 2,
            width: { xs: 160, sm: 280 },
          }}
        >
          <Search size={17} color="#8B93A1" />

          <InputBase
            placeholder="Search anything..."
            sx={{
              ml: 1,
              fontSize: 13,
              width: "100%",
            }}
          />
        </Box>

        <Box sx={{ flex: 1 }} />

        <IconButton sx={{ mr: 1 }}>
          <Badge color="error" variant="dot">
            <Bell size={19} />
          </Badge>
        </IconButton>

        <Divider orientation="vertical" flexItem sx={{ mx: 1.5, my: 2 }} />

        <Box
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.2,
            cursor: "pointer",
          }}
        >
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "#5965D8",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            VB
          </Avatar>

          <Box sx={{ display: { xs: "none", sm: "block" } }}>
            <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
              Vishal Bhagat
            </Typography>
            <Typography sx={{ fontSize: 10 }} color="text.secondary">
              Administrator
            </Typography>
          </Box>

          <ChevronDown size={15} color="#8B93A1" />
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem onClick={() => setAnchorEl(null)}>My Profile</MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>
            Account Settings
          </MenuItem>
          <MenuItem onClick={() => setAnchorEl(null)}>Sign Out</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
