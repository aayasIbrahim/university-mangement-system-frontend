import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  FileText,
  Layers,
  UsersRound,
} from "lucide-react";
import { RoleDashboardOverview } from "@/components/dashboard/role-dashboard-overview";

const links = [
  {
    title: "Programs",
    description: "Manage the programs offered by your department.",
    href: "/department-admin/programs",
    icon: BookOpen,
  },
  {
    title: "Batches",
    description: "Review batches, semesters, and student counts.",
    href: "/department-admin/batches",
    icon: Layers,
  },
  {
    title: "Courses",
    description: "Maintain courses and prerequisite requirements.",
    href: "/department-admin/courses",
    icon: BookOpen,
  },
  {
    title: "Sections",
    description: "Organize classes and assign teaching space.",
    href: "/department-admin/sections",
    icon: Layers,
  },
  {
    title: "Enrollments",
    description: "Monitor student course registrations.",
    href: "/department-admin/enrollments",
    icon: UsersRound,
  },
  {
    title: "Attendance",
    description: "Review attendance records across sections.",
    href: "/department-admin/attendance",
    icon: CalendarCheck,
  },
  {
    title: "Exams & marks",
    description: "Schedule exams and review submitted marks.",
    href: "/department-admin/exams",
    icon: ClipboardList,
  },
  {
    title: "Academic reports",
    description: "Analyse department and program performance.",
    href: "/department-admin/academic-reports",
    icon: BarChart3,
  },
  {
    title: "Transcripts",
    description: "Check student academic records and transcripts.",
    href: "/department-admin/transcripts",
    icon: FileText,
  },
] as const;

export default function DepartmentAdminOverviewPage() {
  return (
    <RoleDashboardOverview
      title="Department admin"
      description="Manage your department's programs, courses, academic operations, and student applications."
      links={[...links]}
    />
  );
}
