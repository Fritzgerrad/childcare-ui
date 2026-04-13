export type Parent = {
  id: string;
  name: string;
  relation: string;
  email: string;
  phone: string;
  childName: string;
  childAge: string;
  childClass: string;
  address: string;
  status: string;
  joinedDate: string;
  notes: string;
  nextMeeting: string;
};

export const parents: Parent[] = [
  {
    id: "elena-wong",
    name: "Elena Wong",
    relation: "Mother",
    email: "elena.wong@example.com",
    phone: "+65 9123 9876",
    childName: "Noah Wong",
    childAge: "3 yrs",
    childClass: "Sunflower Class",
    address: "Block A, Unit 12",
    status: "Active",
    joinedDate: "2023-10-05",
    notes: "Prefers weekly progress updates by email and supports sensory learning at home.",
    nextMeeting: "2025-04-20",
  },
  {
    id: "min-jun-park",
    name: "Min-jun Park",
    relation: "Father",
    email: "minjun.park@example.com",
    phone: "+65 9456 1122",
    childName: "Jia Park",
    childAge: "4 yrs",
    childClass: "Rainbow Class",
    address: "Block B, Unit 8",
    status: "Active",
    joinedDate: "2024-01-18",
    notes: "Interested in classroom visits and activity feedback after each term.",
    nextMeeting: "2025-05-10",
  },
  {
    id: "sophia-chan",
    name: "Sophia Chan",
    relation: "Guardian",
    email: "sophia.chan@example.com",
    phone: "+65 9788 3344",
    childName: "Mia Chan",
    childAge: "2 yrs",
    childClass: "Meadow Class",
    address: "Block C, Unit 17",
    status: "Pending",
    joinedDate: "2025-02-12",
    notes: "New enrollee with dietary preferences and transition support requested.",
    nextMeeting: "2025-04-22",
  },
];
