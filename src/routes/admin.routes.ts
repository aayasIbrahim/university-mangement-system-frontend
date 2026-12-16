import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Layers,
  ScrollText,
  UserRound,
  UsersRound,
} from "lucide-react";

const prefix = "/admin";

export const adminRoutes = [
  {
    title: "Management",
    items: [
      { title: "Overview", url: prefix, icon: LayoutDashboard },
      { title: "Users", url: `${prefix}/users`, icon: UsersRound },
      {
        title: "Student Applications",
        url: `${prefix}/applications`,
        icon: FileCheck2,
      },
      { title: "Audit Logs", url: `${prefix}/audit-logs`, icon: ScrollText },
    ],
  },
  {
    title: "Academic Setup",
    items: [
      { title: "Departments", url: `${prefix}/departments`, icon: Building2 },
      { title: "Programs", url: `${prefix}/programs`, icon: BookOpen },
      { title: "Batches", url: `${prefix}/batches`, icon: Layers },
      { title: "Courses", url: `${prefix}/courses`, icon: BookOpen },
      { title: "Semesters", url: `${prefix}/semesters`, icon: CalendarDays },
      { title: "Sections", url: `${prefix}/sections`, icon: Layers },
    ],
  },
  {
    title: "Academics",
    items: [
      { title: "Enrollments", url: `${prefix}/enrollments`, icon: UsersRound },
      { title: "Attendance", url: `${prefix}/attendance`, icon: CalendarCheck },
      { title: "Exams", url: `${prefix}/exams`, icon: ClipboardList },
      { title: "Transcripts", url: `${prefix}/transcripts`, icon: FileText },
      {
        title: "Academic Reports",
        url: `${prefix}/academic-reports`,
        icon: BarChart3,
      },
    ],
  },
  {
    title: "Finance",
    items: [
      { title: "Invoices", url: `${prefix}/invoices`, icon: CreditCard },
    ],
  },
  {
    title: "Account",
    items: [{ title: "Profile", url: `${prefix}/profile`, icon: UserRound }],
  },
];