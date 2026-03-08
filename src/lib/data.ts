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

export const CATEGORIES: { name: OpportunityType; icon: string }[] = [
  { name: "Scholarship", icon: "🎓" },
  { name: "Internship", icon: "💼" },
  { name: "Competition", icon: "🏆" },
  { name: "Exchange Program", icon: "✈️" },
  { name: "Mentorship", icon: "🤝" },
  { name: "Funded Training", icon: "📚" },
  { name: "Fellowship", icon: "🌟" },
  { name: "Grant", icon: "💰" },
  { name: "Conference", icon: "🎤" },
  { name: "Volunteering", icon: "🌍" },
  { name: "Summer Program", icon: "☀️" },
  { name: "Entrepreneurship", icon: "🚀" },
  { name: "Student Prize", icon: "🏅" },
  { name: "Study Abroad", icon: "🌎" },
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
