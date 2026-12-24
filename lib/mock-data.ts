export type FamilyMember = {
  name: string;
  initials: string;
  color: string;
};

export type FamilyEvent = {
  id: number;
  title: string;
  time: string;
  person: string;
  category: "school" | "appointment" | "activity" | "family";
};

export type FamilyTask = {
  id: number;
  title: string;
  assignee: string;
  due: string;
  priority: "High" | "Medium" | "Low";
  done: boolean;
};

export const familyMembers: FamilyMember[] = [
  { name: "Sarah", initials: "S", color: "rose" },
  { name: "David", initials: "D", color: "blue" },
  { name: "Emma", initials: "E", color: "gold" },
  { name: "Leo", initials: "L", color: "sage" },
];

export const familyEvents: FamilyEvent[] = [
  { id: 1, title: "Emma's school pickup", time: "3:00 PM", person: "Sarah", category: "school" },
  { id: 2, title: "Doctor appointment", time: "4:30 PM", person: "Emma", category: "appointment" },
  { id: 3, title: "Soccer practice", time: "5:30 PM", person: "Emma", category: "activity" },
  { id: 4, title: "Family dinner", time: "7:00 PM", person: "Everyone", category: "family" },
];

export const familyTasks: FamilyTask[] = [
  { id: 1, title: "Pack Emma's soccer bag", assignee: "Sarah", due: "Today", priority: "High", done: false },
  { id: 2, title: "Water the plants", assignee: "David", due: "Today", priority: "Low", done: false },
  { id: 3, title: "Read 20 minutes", assignee: "Emma", due: "Today", priority: "Medium", done: true },
];

export const groceryItems = [
  { id: 1, name: "Avocados", category: "Produce", quantity: "3 ripe", assignee: "Sarah", done: false },
  { id: 2, name: "Oat milk", category: "Dairy & eggs", quantity: "2 cartons", assignee: "David", done: false },
  { id: 3, name: "Sourdough bread", category: "Bakery", quantity: "1 loaf", assignee: "Sarah", done: true },
  { id: 4, name: "Cherry tomatoes", category: "Produce", quantity: "1 basket", assignee: "David", done: false },
  { id: 5, name: "Dish soap", category: "Household", quantity: "1 bottle", assignee: "Sarah", done: false },
];

export const recentActivity = [
  { id: 1, person: "Sarah", initials: "S", color: "rose", action: "added oat milk to groceries", time: "12 min ago" },
  { id: 2, person: "David", initials: "D", color: "blue", action: "finished the kitchen cleanup", time: "48 min ago" },
  { id: 3, person: "Sarah", initials: "S", color: "rose", action: "added Emma's school concert", time: "Yesterday" },
  { id: 4, person: "David", initials: "D", color: "blue", action: "updated the summer trip", time: "Yesterday" },
];
