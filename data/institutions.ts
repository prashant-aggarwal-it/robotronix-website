export type InstitutionTone = "purple" | "teal" | "orange" | "pink" | "blue" | "navy";

export type Institution = {
  name: string;
  shortName: string;
  logo: string;
  type: "School" | "Preschool" | "Education Initiative" | "Education Organisation" | "Civic Education";
  tone: InstitutionTone;
};

export const institutions: Institution[] = [
  {
    name: "Cambridge School, Srinivaspuri",
    shortName: "Cambridge School",
    logo: "/institutions/optimized/cambridge-school-srinivaspuri.webp",
    type: "School",
    tone: "purple",
  },
  {
    name: "DD Blessings School",
    shortName: "DD Blessings",
    logo: "/institutions/optimized/dd-blessings-school.webp",
    type: "School",
    tone: "orange",
  },
  {
    name: "Municipal Corporation of Delhi",
    shortName: "Municipal Corporation of Delhi",
    logo: "/institutions/optimized/municipal-corporation-delhi.webp",
    type: "Civic Education",
    tone: "blue",
  },
  {
    name: "Mother's Dreamland",
    shortName: "Mother's Dreamland",
    logo: "/institutions/optimized/mothers-dreamland-school.webp",
    type: "School",
    tone: "pink",
  },
  {
    name: "Mother's Dreamland Junior High School",
    shortName: "Mother's Dreamland Junior High",
    logo: "/institutions/optimized/mothers-dreamland-junior-high-school.webp",
    type: "School",
    tone: "teal",
  },
  {
    name: "Nav Bharti Convent School",
    shortName: "Nav Bharti Convent School",
    logo: "/institutions/optimized/nav-bharti-convent-school.webp",
    type: "School",
    tone: "purple",
  },
  {
    name: "Holy Trinity School",
    shortName: "Holy Trinity School",
    logo: "/institutions/optimized/holy-trinity-school.webp",
    type: "School",
    tone: "teal",
  },
  {
    name: "Queen Global International School",
    shortName: "Queen Global International School",
    logo: "/institutions/optimized/queen-global-international-school.webp",
    type: "School",
    tone: "pink",
  },
  {
    name: "Salwan Education Trust",
    shortName: "Salwan Education Trust",
    logo: "/institutions/optimized/salwan-education-trust.webp",
    type: "Education Organisation",
    tone: "orange",
  },
  {
    name: "S.R. DAV Public School, Dayanand Vihar",
    shortName: "S.R. DAV, Dayanand Vihar",
    logo: "/institutions/optimized/srdav-dayanand-vihar.webp",
    type: "School",
    tone: "navy",
  },
  {
    name: "Vidyanjali – A School Volunteer Programme",
    shortName: "Vidyanjali",
    logo: "/institutions/optimized/vidyanjali.webp",
    type: "Education Initiative",
    tone: "blue",
  },
  {
    name: "Peek-a-Boo Preschool",
    shortName: "Peek-a-Boo Preschool",
    logo: "/institutions/optimized/peekaboo-preschool.webp",
    type: "Preschool",
    tone: "pink",
  },
];
