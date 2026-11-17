import {
  AppBar,
  Toolbar,
  Box,
  TextField,
  InputAdornment,
  Button,
  Chip,
  IconButton,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AddIcon from "@mui/icons-material/Add";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

export default function Header() {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: "1px solid #E2E8F0",
        bgcolor: "#fff",
      }}
    >
      <Toolbar
        variant="dense"
        sx={{
          minHeight: "48px !important",
          px: "16px !important",
          gap: 1,
        }}
      >
        <TextField
          size="small"
          placeholder="Search flat number, owner name, phone, or vehicle plate..."
          sx={{
            width: 330,
            "& .MuiInputBase-root": {
              height: 31,
              fontSize: 10,
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ fontSize: 16 }} />
                </InputAdornment>
              ),
            },
          }}
        />

        <Box sx={{ flexGrow: 1 }} />

        <Chip
          icon={<CalendarMonthOutlinedIcon />}
          label="FY 2026-27"
          size="small"
          variant="outlined"
          sx={{ fontSize: 10, height: 25 }}
        />

        <Chip
          label="Super Admin"
          size="small"
          color="primary"
          variant="outlined"
          sx={{ fontSize: 10, height: 25 }}
        />

        <IconButton size="small">
          <NotificationsNoneIcon fontSize="small" />
        </IconButton>

        <Button
          size="small"
          variant="contained"
          startIcon={<AddIcon />}
          sx={{ height: 29, px: 1.5 }}
        >
          Quick Action
        </Button>

        <IconButton
          size="small"
          sx={{
            bgcolor: "primary.main",
            color: "#fff",
            borderRadius: 1,
            "&:hover": { bgcolor: "primary.dark" },
          }}
        >
          <PersonOutlinedIcon fontSize="small" />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
