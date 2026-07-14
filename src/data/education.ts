export type Education = {
  id: string;
  degree: string;
  field: string;
  institution: string;
  duration: string;
  score?: string;
  note?: string;
};

export const education: Education[] = [
  {
    id: "iitg",
    degree: "M.Tech",
    field: "Computer Science & Engineering",
    institution: "Indian Institute of Technology, Guwahati",
    duration: "2021 – 2023 · Full-time",
    score: "CGPA 8.8",
    note: "Thesis: Data Placement Optimization for Hybrid Memory Architectures",
  },
  {
    id: "banasthali",
    degree: "B.Tech",
    field: "Computer Science & Engineering",
    institution: "Banasthali University",
    duration: "2013 – 2017",
    score: "79.07%",
  },
];

export const certifications: string[] = [
  "Machine Learning & Deep Learning — IIT Guwahati",
  "Natural Language Processing — IIT Guwahati",
];

export type Award = {
  id: string;
  title: string;
  event: string;
  year: string;
  description: string;
  highlight?: string;
};

export const awards: Award[] = [
  {
    id: "sap-storytelling",
    title: "Winner — Best Storytelling",
    event: "SAP Hackathon",
    year: "2024",
    highlight: "Among 30+ teams",
    description:
      "Built and pitched a working backend prototype to senior leadership, winning the storytelling track.",
  },
  {
    id: "pan-iit",
    title: "Winner — IoT Automation",
    event: "PAN IIT Hackathon",
    year: "2023",
    highlight: "Top of 100+ teams",
    description:
      "IoT smart-agriculture automation system ranked first among 100+ competing teams.",
  },
  {
    id: "ric",
    title: "2nd Place",
    event: "RIC 2022 Hackathon · IIT Guwahati",
    year: "2022",
    highlight: "Full-stack build",
    description:
      "Shipped a full-stack COVID Management Dashboard with REST APIs and an MS Teams chatbot.",
  },
  {
    id: "tech-talk",
    title: "Winner — Tech Talk",
    event: "Research & Industrial Conclave · IIT Guwahati",
    year: "2022",
    highlight: "Research showcase",
    description:
      "Recognized for a standout technical talk at the annual research and industrial conclave.",
  },
];
