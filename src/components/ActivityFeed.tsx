import { Box, Paper, Typography, Avatar } from "@mui/material";
import { Wallet, UserPlus, Megaphone, ClipboardList } from "lucide-react";

const activities = [
  {
    title: "Maintenance payment received",
    description: "Rahul Sharma paid ₹4,500 for flat A-204",
    time: "10 minutes ago",
    icon: Wallet,
    color: "#16845B",
    background: "#E8F6EF",
  },
  {
    title: "New resident added",
    description: "Priya Mehta added to flat B-102",
    time: "45 minutes ago",
    icon: UserPlus,
    color: "#5965D8",
    background: "#EEF0FF",
  },
  {
    title: "New announcement published",
    description: "Monthly society meeting scheduled",
    time: "2 hours ago",
    icon: Megaphone,
    color: "#D99127",
    background: "#FFF5E5",
  },
  {
    title: "New complaint registered",
    description: "Water leakage reported in flat B-301",
    time: "3 hours ago",
    icon: ClipboardList,
    color: "#D94B4B",
    background: "#FDECEC",
  },
];

function ActivityFeed() {
  return (
    <Paper variant="outlined" sx={{ p: 2.5 }}>
      <Box sx={{ mb: 2.5 }}>
        <Typography sx={{ fontWeight: 600 }}>Recent Activity</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.5 }}>
          Latest updates from your society
        </Typography>
      </Box>

      {activities.map((activity, index) => {
        const Icon = activity.icon;

        return (
          <Box
            key={activity.title}
            sx={{
              display: "flex",
              gap: 1.5,
              pb: index === activities.length - 1 ? 0 : 2,
            }}
          >
            <Avatar
              variant="rounded"
              sx={{
                width: 36,
                height: 36,
                bgcolor: activity.background,
                color: activity.color,
              }}
            >
              <Icon size={17} />
            </Avatar>

            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                {activity.title}
              </Typography>

              <Typography
                sx={{ fontSize: 11, color: "text.secondary", mt: 0.3 }}
              >
                {activity.description}
              </Typography>

              <Typography
                sx={{ fontSize: 10, color: "text.secondary", mt: 0.7 }}
              >
                {activity.time}
              </Typography>
            </Box>
          </Box>
        );
      })}
    </Paper>
  );
}

export default ActivityFeed;
