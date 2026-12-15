import {
  BookOpen,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Layers,
  UserRound,
  UsersRound,
} from "lucide-react";

const prefix = "/instructor";

export const instructorRoutes = [
  {
    title: "Teaching",
    items: [
      { title: "Overview", url: prefix, icon: LayoutDashboard },
      { title: "Sections", url: `${prefix}/sections`, icon: Layers },
      { title: "Semesters", url: `${prefix}/semesters`, icon: CalendarDays },
      { title: "Enrollments", url: `${prefix}/enrollments`, icon: UsersRound },
      { title: "Attendance", url: `${prefix}/attendance`, icon: CalendarCheck },
      { title: "Exams & Marks", url: `${prefix}/exams`, icon: ClipboardList },
      { title: "Transcripts", url: `${prefix}/transcripts`, icon: FileText },
    ],
  },
  {
    title: "Account",
    items: [
      { title: "Profile", url: `${prefix}/profile`, icon: UserRound },
    ],
  },
];