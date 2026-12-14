import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Layers,
  UserRound,
  UsersRound,
} from "lucide-react";

const prefix = "/department-admin";

export const departmentAdminRoutes = [
  {
    title: "Management",
    items: [
      { title: "Overview", url: prefix, icon: LayoutDashboard },
      {
        title: "Student Applications",
        url: `${prefix}/applications`,
        icon: FileCheck2,
      },
    ],
  },
  {
    title: "Academic Setup",
    items: [
      { title: "Department", url: `${prefix}/department`, icon: Building2 },
      { title: "Programs", url: `${prefix}/programs`, icon: BookOpen },
      { title: "Batches", url: `${prefix}/batches`, icon: Layers },
      { title: "Courses", url: `${prefix}/courses`, icon: BookOpen },
      { title: "Semesters", url: `${prefix}/semesters`, icon: CalendarDays },
      { title: "Sections", url: `${prefix}/sections`, icon: Layers },
    ],
  },
  {
    title: "Academic Operations",
    items: [
      { title: "Enrollments", url: `${prefix}/enrollments`, icon: UsersRound },
      { title: "Attendance", url: `${prefix}/attendance`, icon: CalendarCheck },
      { title: "Exams & Marks", url: `${prefix}/exams`, icon: ClipboardList },
      { title: "Transcripts", url: `${prefix}/transcripts`, icon: FileText },
      {
        title: "Academic Reports",
        url: `${prefix}/academic-reports`,
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Profile", url: `${prefix}/profile`, icon: UserRound },
    ],
  },
];