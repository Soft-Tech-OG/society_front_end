import {
  Box,
  Paper,
  Typography,
  Chip,
  Avatar,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

const payments = [
  {
    name: "Rahul Sharma",
    flat: "A-204",
    date: "26 Nov 2026",
    amount: "₹4,500",
    method: "UPI",
    status: "Paid",
    initials: "RS",
  },
  {
    name: "Priya Mehta",
    flat: "B-102",
    date: "26 Nov 2026",
    amount: "₹5,200",
    method: "Bank",
    status: "Paid",
    initials: "PM",
  },
  {
    name: "Amit Patel",
    flat: "A-305",
    date: "25 Nov 2026",
    amount: "₹4,500",
    method: "UPI",
    status: "Paid",
    initials: "AP",
  },
  {
    name: "Neha Joshi",
    flat: "C-401",
    date: "25 Nov 2026",
    amount: "₹4,800",
    method: "Cash",
    status: "Pending",
    initials: "NJ",
  },
];

function RecentPayments() {
  return (
    <Paper variant="outlined" sx={{ height: "100%", overflow: "hidden" }}>
      <Box
        sx={{
          p: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 600 }}>Recent Payments</Typography>
          <Typography sx={{ fontSize: 12, mt: 0.5 }} color="text.secondary">
            Latest maintenance transactions
          </Typography>
        </Box>

        <Button size="small">View all</Button>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Table size="small" sx={{ minWidth: 550 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F9FAFB" }}>
              <TableCell>Resident</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.flat} hover>
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: "#EEF0FF",
                        color: "#5965D8",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {payment.initials}
                    </Avatar>

                    <Box>
                      <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                        {payment.name}
                      </Typography>
                      <Typography sx={{ fontSize: 11 }} color="text.secondary">
                        {payment.flat}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontSize: 12 }}>{payment.date}</Typography>
                  <Typography sx={{ fontSize: 10 }} color="text.secondary">
                    {payment.method}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                    {payment.amount}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Chip
                    label={payment.status}
                    size="small"
                    color={payment.status === "Paid" ? "success" : "warning"}
                    variant="outlined"
                    sx={{ fontSize: 10, height: 23 }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Paper>
  );
}

export default RecentPayments;
