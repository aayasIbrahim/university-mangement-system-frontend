import {
  CalendarDays,
  CreditCard,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

const prefix = "/finance";

export const financeAdminRoutes = [
  {
    title: "Finance",
    items: [
      { title: "Overview", url: prefix, icon: LayoutDashboard },
      { title: "Invoices", url: `${prefix}/invoices`, icon: CreditCard },
      { title: "Semesters", url: `${prefix}/semesters`, icon: CalendarDays },
    ],
  },
  {
    title: "Account",
    items: [{ title: "Profile", url: `${prefix}/profile`, icon: UserRound }],
  },
];