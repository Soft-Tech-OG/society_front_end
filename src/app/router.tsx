import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import Dashboard from "../features/dashboard/Dashboard";

import AuthRoutes from "auth/AuthRoutes";
import { societyAuthConfig } from "../config/auth.config";

function Placeholder({ title }: { title: string }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>This module is coming soon.</p>
    </div>
  );
}

const routes = [
  ["society", "Society Profile"],
  ["wings", "Wings & Buildings"],
  ["flats", "Floors & Flats"],
  ["owners", "Owners"],
  ["tenants", "Tenants"],
  ["parking", "Parking Management"],
  ["vehicles", "Vehicle Management"],
  ["documents", "Document Vault"],
  ["society-documents", "Society Documents"],
  ["maintenance", "Maintenance"],
  ["payments", "Payments"],
  ["expenses", "Expenses"],
  ["complaints", "Complaints"],
  ["announcements", "Announcements"],
  ["visitors", "Visitors"],
  ["amenities", "Amenities"],
  ["users", "Users & Roles"],
  ["reports", "Reports"],
  ["settings", "Settings"],
];

const router = createBrowserRouter([
  // Authentication routes - outside AppLayout
  {
    path: "/auth/*",
    element: <AuthRoutes config={societyAuthConfig} />,
  },

  // SocietyOS application routes
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      ...routes.map(([path, title]) => ({
        path,
        element: <Placeholder title={title} />,
      })),
    ],
  },
]);

export default router;
