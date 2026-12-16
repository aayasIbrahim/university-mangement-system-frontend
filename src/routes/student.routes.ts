import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileText,
  Layers,
  LayoutDashboard,
  UserRound,
  UsersRound,
} from "lucide-react";

const prefix = "/student";

export const studentRoutes = [
  {
    title: "My Study",
    items: [
      { title: "Overview", url: prefix, icon: LayoutDashboard },
      { title: "Courses", url: `${prefix}/courses`, icon: BookOpen },
      { title: "Semesters", url: `${prefix}/semesters`, icon: CalendarDays },
      { title: "Sections", url: `${prefix}/sections`, icon: Layers },
      {
        title: "My Enrollments",
        url: `${prefix}/enrollments`,
        icon: UsersRound,
      },
      {
        title: "Attendance",
        url: `${prefix}/attendance`,
        icon: CalendarCheck,
      },
      {
        title: "Exams & Marks",
        url: `${prefix}/exams`,
        icon: ClipboardList,
      },
      { title: "Transcripts", url: `${prefix}/transcripts`, icon: FileText },
    ],
  },
  {
    title: "Finance",
    items: [
      { title: "My Invoices", url: `${prefix}/invoices`, icon: CreditCard },
    ],
  },
  {
    title: "Account",
    items: [{ title: "Profile", url: `${prefix}/profile`, icon: UserRound }],
  },
];