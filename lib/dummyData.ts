export type User = {
  id: string;
  name: string;
  age: number;
  email: string;
  phone: string;
  city: string;
  avatar: { uri: string };
};

export const dummyData: User[] = [
  {
    id: "1",
    name: "John Doe",
    age: 28,
    email: "john@example.com",
    phone: "123-456-7890",
    city: "Karachi",
    avatar: { uri: "https://randomuser.me/api/portraits/men/1.jpg" },
  },
  {
    id: "2",
    name: "Jane Smith",
    age: 32,
    email: "jane@example.com",
    phone: "987-654-3210",
    city: "Lahore",
    avatar: { uri: "https://randomuser.me/api/portraits/women/2.jpg" },
  },
  {
    id: "3",
    name: "Bob Johnson",
    age: 45,
    email: "bob@example.com",
    phone: "555-666-7777",
    city: "Islamabad",
    avatar: { uri: "https://randomuser.me/api/portraits/men/3.jpg" },
  },
  {
    id: "4",
    name: "Alice Brown",
    age: 23,
    email: "alice@example.com",
    phone: "111-222-3333",
    city: "Multan",
    avatar: { uri: "https://randomuser.me/api/portraits/women/4.jpg" },
  },
  {
    id: "5",
    name: "Charlie Green",
    age: 36,
    email: "charlie@example.com",
    phone: "444-555-6666",
    city: "Faisalabad",
    avatar: { uri: "https://randomuser.me/api/portraits/men/5.jpg" },
  },
  {
    id: "6",
    name: "Emily White",
    age: 29,
    email: "emily@example.com",
    phone: "777-888-9999",
    city: "Peshawar",
    avatar: { uri: "https://randomuser.me/api/portraits/women/6.jpg" },
  },
];
