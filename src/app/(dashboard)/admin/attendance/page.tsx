import { CalendarCheck } from "lucide-react";
import { AdminSectionPage } from "@/components/dashboard/admin-section-page";

export default function AdminAttendancePage() {
  return (
    <AdminSectionPage
      title="Attendance"
      description="Review attendance records across the university."
      icon={CalendarCheck}
    />
  );
}
