import type { Metadata } from "next";
import AdminDashboard from "@/components/features/admin/dashboard/AdminDashboard";

export const metadata: Metadata = {
  title: "مدیریت",
};

const AdminPage = () => {
  return <AdminDashboard />;
};

export default AdminPage;
