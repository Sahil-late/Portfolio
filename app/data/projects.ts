
export type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: "In progress" | "Developed";
};

export const projects: Project[] = [
  {
    number: "01",
    name: "PrepPath",
    category: "Learning Platform",
    description:
      "A skill-development platform focused on helping learners organize their learning journey and track their progress.",
    technologies: ["React", "TypeScript", "Node.js"],
    status: "In progress",
  },
  {
    number: "02",
    name: "Puja Management Dashboard",
    category: "Admin Dashboard",
    description:
      "An administration dashboard for managing puja services, bookings, devotees and payment information.",
    technologies: ["React", "TypeScript", "Express", "MongoDB"],
    status: "Developed",
  },
  {
    number: "03",
    name: "Electro All Bazaar",
    category: "Web Application",
    description:
      "An e-commerce project exploring product discovery and online shopping experiences.",
    technologies: ["React", "JavaScript"],
    status: "Developed",
  },
];
