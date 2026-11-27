import { Box, Grid } from "@mui/material";

import { Building2, Users, Wallet, Clock } from "lucide-react";

import DashboardHeader from "../../components/DashboardHeader";
import StatCard from "../../components/StatCard";
import CollectionChart from "../../components/CollectionChart";
import RecentPayments from "../../components/RecentPayments";
import ComplaintsOverview from "../../components/ComplaintsOverview";
import ActivityFeed from "../../components/ActivityFeed";

function Dashboard() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Page Header */}
      <DashboardHeader />

      {/* Statistics */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard
            title="Total Flats"
            value="240"
            subtitle="Total registered units"
            change="4.5%"
            positive={true}
            icon={Building2}
            color="#5965D8"
            background="#EEF0FF"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard
            title="Total Residents"
            value="586"
            subtitle="Compared to last month"
            change="8.2%"
            positive={true}
            icon={Users}
            color="#16845B"
            background="#E8F6EF"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard
            title="Monthly Collection"
            value="₹8.4L"
            subtitle="Compared to last month"
            change="12.5%"
            positive={true}
            icon={Wallet}
            color="#D99127"
            background="#FFF5E5"
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
          <StatCard
            title="Pending Dues"
            value="₹1.2L"
            subtitle="Compared to last month"
            change="5.2%"
            positive={false}
            icon={Clock}
            color="#D94B4B"
            background="#FDECEC"
          />
        </Grid>
      </Grid>

      {/* Financial Overview */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <CollectionChart />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <ComplaintsOverview />
        </Grid>
      </Grid>

      {/* Payments and Activity */}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <RecentPayments />
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <ActivityFeed />
        </Grid>
      </Grid>
    </Box>
  );
}

export default Dashboard;
