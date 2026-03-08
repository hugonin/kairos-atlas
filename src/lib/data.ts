export type OpportunityType =
  | "Scholarship"
  | "Internship"
  | "Competition"
  | "Exchange Program"
  | "Mentorship"
  | "Funded Training"
  | "Fellowship"
  | "Grant"
  | "Conference"
  | "Volunteering"
  | "Summer Program"
  | "Entrepreneurship"
  | "Student Prize"
  | "Study Abroad";

export type FundingType = "Fully Funded" | "Partially Funded" | "Paid" | "Unpaid";

export type EligibilityType = "Students" | "Graduates" | "Professionals" | "All";

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  types: OpportunityType[];
  country: string;
  location: string;
  fundingType: FundingType;
  eligibility: EligibilityType[];
  fieldOfStudy: string[];
  deadline: string;
  applicationUrl: string;
  description: string;
  benefits: string[];
  requirements: string[];
  applicationSteps: string[];
  featured: boolean;
  createdAt: string;
  popularity: number;
}

export const CATEGORIES: { name: OpportunityType; icon: string; count: number }[] = [
  { name: "Scholarship", icon: "🎓", count: 245 },
  { name: "Internship", icon: "💼", count: 189 },
  { name: "Competition", icon: "🏆", count: 67 },
  { name: "Exchange Program", icon: "✈️", count: 93 },
  { name: "Mentorship", icon: "🤝", count: 41 },
  { name: "Funded Training", icon: "📚", count: 78 },
  { name: "Fellowship", icon: "🌟", count: 56 },
  { name: "Grant", icon: "💰", count: 112 },
  { name: "Conference", icon: "🎤", count: 34 },
  { name: "Volunteering", icon: "🌍", count: 89 },
  { name: "Summer Program", icon: "☀️", count: 45 },
  { name: "Entrepreneurship", icon: "🚀", count: 63 },
  { name: "Student Prize", icon: "🏅", count: 28 },
  { name: "Study Abroad", icon: "🌎", count: 74 },
];

export const COUNTRIES = [
  "United States", "United Kingdom", "Germany", "Canada", "Australia",
  "France", "Japan", "South Korea", "Netherlands", "Switzerland",
  "Sweden", "Singapore", "UAE", "Global", "Multiple Countries",
];

export const FIELDS_OF_STUDY = [
  "STEM", "Business", "Arts & Humanities", "Social Sciences",
  "Medicine & Health", "Law", "Engineering", "Education",
  "Environmental Science", "Computer Science", "All Fields",
];

export const mockOpportunities: Opportunity[] = [
  {
    id: "1",
    title: "Chevening Scholarship 2026",
    organization: "UK Government",
    types: ["Scholarship", "Study Abroad"],
    country: "United Kingdom",
    location: "London, UK",
    fundingType: "Fully Funded",
    eligibility: ["Graduates", "Professionals"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-11-03",
    applicationUrl: "https://chevening.org",
    description: "Chevening Scholarships are the UK government's global scholarship programme, funded by the Foreign, Commonwealth and Development Office and partner organisations. The scholarships are awarded to outstanding emerging leaders to pursue a one-year master's degree in the United Kingdom.",
    benefits: ["Full tuition fees", "Monthly living allowance", "Return airfare", "Thesis or dissertation grant", "Arrival allowance", "Homeward departure allowance"],
    requirements: ["Citizenship of a Chevening-eligible country", "At least 2 years of work experience", "Return to your country of citizenship for at least two years after the award", "Apply to three eligible UK university courses"],
    applicationSteps: ["Check eligibility", "Choose three UK university courses", "Complete online application", "Submit references", "Attend interview if shortlisted"],
    featured: true,
    createdAt: "2026-03-01",
    popularity: 98,
  },
  {
    id: "2",
    title: "Google Summer of Code 2026",
    organization: "Google",
    types: ["Internship", "Funded Training"],
    country: "Global",
    location: "Remote",
    fundingType: "Paid",
    eligibility: ["Students"],
    fieldOfStudy: ["Computer Science", "Engineering"],
    deadline: "2026-04-04",
    applicationUrl: "https://summerofcode.withgoogle.com",
    description: "Google Summer of Code is a global, online program focused on bringing new contributors into open source software development. GSoC Contributors work with an open source organization on a 12+ week programming project under the guidance of mentors.",
    benefits: ["Stipend based on location", "Mentorship from experienced developers", "Open source contribution experience", "Google swag"],
    requirements: ["Must be 18 years or older", "Must be eligible to work in their country", "Must be a new or beginner open source contributor"],
    applicationSteps: ["Explore participating organizations", "Contact mentors", "Write a project proposal", "Submit application"],
    featured: true,
    createdAt: "2026-02-15",
    popularity: 95,
  },
  {
    id: "3",
    title: "DAAD Research Grants",
    organization: "DAAD",
    types: ["Scholarship", "Fellowship"],
    country: "Germany",
    location: "Various cities, Germany",
    fundingType: "Fully Funded",
    eligibility: ["Graduates", "Professionals"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-10-15",
    applicationUrl: "https://daad.de",
    description: "DAAD scholarships provide foreign graduates, doctoral students, and postdocs with an opportunity to conduct research or study at a state or state-recognized institution of higher education in Germany.",
    benefits: ["Monthly payment of €1,300", "Travel allowance", "Health insurance", "Research allowance"],
    requirements: ["Completed undergraduate degree", "Language proficiency", "Research proposal"],
    applicationSteps: ["Choose a program", "Prepare documents", "Submit online application", "Interview"],
    featured: false,
    createdAt: "2026-03-05",
    popularity: 88,
  },
  {
    id: "4",
    title: "Hult Prize 2026",
    organization: "Hult Prize Foundation",
    types: ["Competition", "Entrepreneurship"],
    country: "Global",
    location: "Multiple Countries",
    fundingType: "Paid",
    eligibility: ["Students"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-06-30",
    applicationUrl: "https://hultprize.org",
    description: "The Hult Prize challenges young people to solve the world's most pressing issues through social entrepreneurship. The winning team receives $1 million in seed capital.",
    benefits: ["$1M seed funding for winners", "Mentorship", "Global network", "Accelerator program"],
    requirements: ["Team of 3-4 members", "At least one enrolled student", "Innovative social enterprise idea"],
    applicationSteps: ["Form a team", "Submit idea", "Win campus round", "Compete in regionals", "Global finals"],
    featured: true,
    createdAt: "2026-02-20",
    popularity: 92,
  },
  {
    id: "5",
    title: "Erasmus Mundus Joint Masters",
    organization: "European Commission",
    types: ["Scholarship", "Study Abroad", "Exchange Program"],
    country: "Multiple Countries",
    location: "Europe",
    fundingType: "Fully Funded",
    eligibility: ["Graduates"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-01-15",
    applicationUrl: "https://erasmus-plus.ec.europa.eu",
    description: "Erasmus Mundus Joint Masters are prestigious, integrated, international study programmes, jointly delivered by an international consortium of higher education institutions from different countries worldwide.",
    benefits: ["Full tuition", "€1,400/month living costs", "Travel & installation costs", "Insurance"],
    requirements: ["Bachelor's degree", "Language proficiency", "Two reference letters"],
    applicationSteps: ["Find an EMJM programme", "Check eligibility", "Apply directly to the consortium", "Prepare documents"],
    featured: false,
    createdAt: "2026-01-05",
    popularity: 90,
  },
  {
    id: "6",
    title: "UN Volunteers Programme",
    organization: "United Nations",
    types: ["Volunteering"],
    country: "Global",
    location: "Various",
    fundingType: "Paid",
    eligibility: ["Graduates", "Professionals"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-12-31",
    applicationUrl: "https://unv.org",
    description: "UN Volunteers serve in a variety of roles across the globe, contributing to peace, development, and humanitarian efforts.",
    benefits: ["Monthly living allowance", "Travel", "Insurance", "Annual leave"],
    requirements: ["At least 25 years old", "University degree or diploma", "2+ years relevant experience"],
    applicationSteps: ["Create profile on UNV website", "Search for assignments", "Apply", "Interview"],
    featured: false,
    createdAt: "2026-03-02",
    popularity: 75,
  },
  {
    id: "7",
    title: "MIT Emerging Talent Program",
    organization: "MIT",
    types: ["Funded Training", "Fellowship"],
    country: "United States",
    location: "Online + Cambridge, MA",
    fundingType: "Fully Funded",
    eligibility: ["Students", "Graduates"],
    fieldOfStudy: ["Computer Science", "STEM"],
    deadline: "2026-05-15",
    applicationUrl: "https://emergingtalent.mit.edu",
    description: "MIT Emerging Talent is a free, credential-bearing pathway for talented individuals worldwide who lack access to advanced education in computer science and data science.",
    benefits: ["Free MIT courses", "Certificate", "Career support", "Community access"],
    requirements: ["Self-taught or non-traditional background", "Strong motivation", "Basic programming knowledge"],
    applicationSteps: ["Complete application form", "Submit motivation essay", "Technical assessment", "Interview"],
    featured: true,
    createdAt: "2026-02-28",
    popularity: 85,
  },
  {
    id: "8",
    title: "Young Leaders Conference 2026",
    organization: "World Economic Forum",
    types: ["Conference"],
    country: "Switzerland",
    location: "Geneva, Switzerland",
    fundingType: "Fully Funded",
    eligibility: ["Professionals"],
    fieldOfStudy: ["All Fields"],
    deadline: "2026-07-01",
    applicationUrl: "https://weforum.org",
    description: "The Young Leaders Conference brings together the most dynamic young leaders from around the world for a week of dialogue, learning, and collaboration on global issues.",
    benefits: ["Full sponsorship", "Networking", "Mentorship", "Global exposure"],
    requirements: ["Under 35 years old", "Leadership track record", "2+ recommendation letters"],
    applicationSteps: ["Submit application", "Provide references", "Selection committee review", "Confirmation"],
    featured: false,
    createdAt: "2026-03-06",
    popularity: 80,
  },
];
