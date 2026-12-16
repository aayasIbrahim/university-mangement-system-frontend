import {
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileText,
  Layers,
  UsersRound,
} from "lucide-react";
import { RoleDashboardOverview } from "@/components/dashboard/role-dashboard-overview";

const links = [
  {
    title: "My sections",
    description: "Open the sections you are teaching this term.",
    href: "/instructor/sections",
    icon: Layers,
  },
  {
    title: "Enrollments",
    description: "See which students are enrolled in your sections.",
    href: "/instructor/enrollments",
    icon: UsersRound,
  },
  {
    title: "Attendance",
    description: "Mark and review attendance for your classes.",
    href: "/instructor/attendance",
    icon: CalendarCheck,
  },
  {
    title: "Exams & marks",
    description: "Schedule exams and submit student marks.",
    href: "/instructor/exams",
    icon: ClipboardList,
  },
  {
    title: "Transcripts",
    description: "Review academic records for your students.",
    href: "/instructor/transcripts",
    icon: FileText,
  },
  {
    title: "Semesters",
    description: "Check semester dates and current term details.",
    href: "/instructor/semesters",
    icon: CalendarDays,
  },
] as const;

export default function InstructorOverviewPage() {
  return (
    <RoleDashboardOverview
      title="Instructor"
      description="Access your teaching sections, enrollments, attendance, exams, and academic records."
      links={[...links]}
    />
  );
}
