import {
  BarChart3,
  BookOpen,
  Building2,
  ClipboardList,
  FileCheck2,
  FileText,
  Layers,
} from "lucide-react";
import { RoleDashboardOverview } from "@/components/dashboard/role-dashboard-overview";

const links = [
  {
    title: "Student applications",
    description: "Review and process new admission applications.",
    href: "/registrar/applications",
    icon: FileCheck2,
  },
  {
    title: "Departments",
    description: "Create departments and manage their details.",
    href: "/registrar/departments",
    icon: Building2,
  },
  {
    title: "Programs",
    description: "Configure degree programs and their requirements.",
    href: "/registrar/programs",
    icon: BookOpen,
  },
  {
    title: "Courses",
    description: "Maintain the university course catalog.",
    href: "/registrar/courses",
    icon: BookOpen,
  },
  {
    title: "Sections",
    description: "Set up class sections, rooms, and capacity.",
    href: "/registrar/sections",
    icon: Layers,
  },
  {
    title: "Exams & marks",
    description: "Track exam schedules and published results.",
    href: "/registrar/exams",
    icon: ClipboardList,
  },
  {
    title: "Transcripts",
    description: "View student transcripts and academic standing.",
    href: "/registrar/transcripts",
    icon: FileText,
  },
  {
    title: "Academic reports",
    description: "Generate semester and performance reports.",
    href: "/registrar/academic-reports",
    icon: BarChart3,
  },
] as const;

export default function RegistrarOverviewPage() {
  return (
    <RoleDashboardOverview
      title="Registrar"
      description="Manage student applications, academic setup, records, and university reports."
      links={[...links]}
    />
  );
}
