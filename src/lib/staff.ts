export type StaffMember = {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  classGroup: string;
  status: string;
  joinedDate: string;
  location: string;
  bio: string;
  specialty: string;
  office: string;
  badge: string;
};

export const staffMembers: StaffMember[] = [
  {
    id: "amelia-jones",
    name: "Amelia Jones",
    role: "Lead Teacher",
    email: "amelia.jones@sunnybuds.org",
    phone: "+65 9123 4567",
    classGroup: "Sunflower Class",
    status: "Active",
    joinedDate: "2023-08-15",
    location: "Block A — Room 5",
    bio: "Amelia brings 8 years of early childhood education experience and specializes in play-based literacy development.",
    specialty: "Classroom leadership, emergent literacy",
    office: "Admin Wing",
    badge: "Level 3 Educator",
  },
  {
    id: "kevin-lee",
    name: "Kevin Lee",
    role: "Assistant Teacher",
    email: "kevin.lee@sunnybuds.org",
    phone: "+65 9876 5432",
    classGroup: "Rainbow Class",
    status: "Active",
    joinedDate: "2024-02-04",
    location: "Block B — Room 2",
    bio: "Kevin supports classroom activities, manages attendance, and assists with daily wellness checks.",
    specialty: "Student wellbeing, classroom support",
    office: "Block B Reception",
    badge: "Level 2 Educator",
  },
  {
    id: "maria-wong",
    name: "Maria Wong",
    role: "Operations Manager",
    email: "maria.wong@sunnybuds.org",
    phone: "+65 9345 6789",
    classGroup: "Operations",
    status: "Active",
    joinedDate: "2022-06-20",
    location: "Head Office",
    bio: "Maria ensures smooth centre operations, coordinates staff schedules, and maintains compliance with school policies.",
    specialty: "Staff coordination, operations",
    office: "Main Office",
    badge: "Team Lead",
  },
  {
    id: "hana-kim",
    name: "Hana Kim",
    role: "Support Specialist",
    email: "hana.kim@sunnybuds.org",
    phone: "+65 9001 2233",
    classGroup: "Meadow Class",
    status: "On Leave",
    joinedDate: "2024-01-10",
    location: "Block C — Room 1",
    bio: "Hana works with preschoolers to build social skills and coordinates parent communication for her class.",
    specialty: "Parent liaison, social-emotional learning",
    office: "Block C Support Hub",
    badge: "Level 2 Educator",
  },
];
