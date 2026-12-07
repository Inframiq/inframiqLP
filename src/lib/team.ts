// Single source of truth for the team roster - the /about crew ledger and
// layout.tsx (Organization/Person structured data) both read it, so every
// displayed name and count derives from this list.

export interface TeamMember {
  name: string;
  role: string;
  employeeId: string;
}

export const team: TeamMember[] = [
  { name: "Bhargav", role: "Co-Founder", employeeId: "2605001" },
  { name: "Bharath.K", role: "Co-Founder & CEO", employeeId: "2605002" },
  { name: "Shaik Siddihqi", role: "Director\nBusiness Strategies", employeeId: "2610001" },
  { name: "Jaswanth Kongara", role: "Global Client Management Lead", employeeId: "2607001" },
  { name: "Kundrapu Tanishq", role: "Technical Head", employeeId: "2606001" },
  { name: "Manideep Boorla", role: "CFO", employeeId: "2607002" },
  { name: "Srinivas Katragadda", role: "Technical Member", employeeId: "2607003" },
  { name: "Kundrapu Jaya Sai Deep", role: "Technical Member", employeeId: "2607004" },
  { name: "Ashok Reddy", role: "Sales Associate", employeeId: "2607005" },
  { name: "Mounika", role: "Service Desk Lead", employeeId: "2607006" },
  { name: "Hemanth", role: "Devops Engineer", employeeId: "2607007" },
  { name: "Harsha Reddi", role: "Technical Member", employeeId: "2607008" },
  { name: "Sanjita Chitrothu", role: "Technical Member", employeeId: "2610002" },
];
