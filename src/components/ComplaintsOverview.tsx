import { Box, Paper, Typography, LinearProgress, Button } from "@mui/material";
import { AlertCircle, Clock, CheckCircle2 } from "lucide-react";

const complaints = [
  {
    title: "Water leakage",
    category: "Plumbing",
    flat: "B-301",
    time: "2 hours ago",
    status: "Open",
  },
  {
    title: "Lift not working",
    category: "Maintenance",
    flat: "A-502",
    time: "5 hours ago",
    status: "In Progress",
  },
  {
    title: "Parking issue",
    category: "Parking",
    flat: "C-105",
    time: "Yesterday",
    status: "Open",
  },
];

function ComplaintsOverview() {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, height: "100%" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Box>
          <Typography sx={{ fontWeight: 600 }}>Complaints</Typography>
          <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.5 }}>
            Current service requests
          </Typography>
        </Box>

        <Button size="small">View all</Button>
      </Box>

      <Box sx={{ display: "flex", gap: 1.5, mb: 3 }}>
        {[
          { label: "Open", value: "12", icon: AlertCircle, color: "#D99127" },
          { label: "Progress", value: "08", icon: Clock, color: "#5965D8" },
          {
            label: "Resolved",
            value: "45",
            icon: CheckCircle2,
            color: "#16845B",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <Box
              key={item.label}
              sx={{
                flex: 1,
                bgcolor: "#F8F9FB",
                borderRadius: 2,
                p: 1.5,
              }}
            >
              <Icon size={16} color={item.color} />
              <Typography sx={{ fontWeight: 700, mt: 0.8, fontSize: 19 }}>
                {item.value}
              </Typography>
              <Typography sx={{ fontSize: 10 }} color="text.secondary">
                {item.label}
              </Typography>
            </Box>
          );
        })}
      </Box>

      <Typography sx={{ fontSize: 12, fontWeight: 600, mb: 1.5 }}>
        Recent complaints
      </Typography>

      {complaints.map((item) => (
        <Box
          key={item.title}
          sx={{
            py: 1.3,
            borderTop: "1px solid #EAECF0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
              {item.title}
            </Typography>
            <Typography sx={{ fontSize: 11 }} color="text.secondary">
              {item.flat} · {item.category} · {item.time}
            </Typography>
          </Box>

          <Box
            sx={{
              fontSize: 10,
              color: item.status === "Open" ? "#B7791F" : "#5965D8",
              bgcolor: item.status === "Open" ? "#FFF7E6" : "#EEF0FF",
              px: 1,
              py: 0.5,
              borderRadius: 1,
              whiteSpace: "nowrap",
            }}
          >
            {item.status}
          </Box>
        </Box>
      ))}
    </Paper>
  );
}

export default ComplaintsOverview;
