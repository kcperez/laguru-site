import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: { absolute: "La Guru — Admin" },
  robots: "noindex, nofollow",
};

export default function AdminPage() {
  return <AdminDashboard />;
}
