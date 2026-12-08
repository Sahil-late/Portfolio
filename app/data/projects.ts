
export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: "In progress" | "Developed";
  link: string;
};

export const projects: Project[] = [
  {
    number: "01",
    name: "PrepPath",
    category: "Learning Platform",
    description:
      "A skill-development platform designed to help learners organize learning paths, develop technical skills, and track their learning progress.",
    technologies: ["React", "TypeScript", "Node.js"],
    status: "In progress",
    link: ``,
  },
  {
    number: "02",
    name: "Puja Management Dashboard",
    category: "Admin Dashboard",
    description:
      "An administration dashboard for managing puja services, bookings, devotees, payments, and operational activities.",
    technologies: ["React", "TypeScript", "Express", "MongoDB","Admin Base Authentication","Firebase Authentication"],
    status: "Developed",
    link: `${process.env.NEXT_PUBLIC_PUJA_DASHBOARD}`,
  },
  {
    number: "03",
    name: "My Private Diary",
    category: "Personal Application",
    description:
      "A personal diary application designed to provide users with a private space to write, organize, and manage their personal thoughts and daily entries.",
    technologies: ["EJS", "ExpressJs", "NodeJs", "MongoDB","Authentication"],
    status: "Developed",
    link: `${process.env.NEXT_PUBLIC_MY_PRIVATE_DIARY}`,
  },

  {
    number: "04",
    name: "bittree",
    category: "Link Management Platform",
    description:
      "A link management platform that allows users to organize, manage, and share multiple links through a centralized and accessible interface.",
    technologies: ["NextJs", "tailwind css","MongoDB"],
    status: "Developed",
    link: `${process.env.NEXT_PUBLIC_BITTREE}`,
  },
  {
    number: "05",
    name: "Smart DSA Reminder And Streak Tracker",
    category: "Productivity Application",
    description:
      "A productivity application that helps developers maintain consistency in data structures and algorithms practice through reminders and streak tracking.",
    technologies: ["NextJs", "tailwind css","MongoDB","Monaco Code Editor","Authentication","NextAuth"],
    status: "Developed",
    link: `${process.env.NEXT_PUBLIC_SMART_DSA_REMINDER_AND_STREAK_TRACKER}`,
  },
];
