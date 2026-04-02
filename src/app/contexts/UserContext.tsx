import { createContext, useContext, useState, ReactNode } from "react";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: "Active" | "Inactive" | "Pending";
  role: string;
  joined: string;
  lastActive: string;
};

type UserContextType = {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (id: number, user: Partial<User>) => void;
  deleteUser: (id: number) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUsers: User[] = [
  { 
    id: 1, 
    name: "John Doe", 
    email: "john@example.com", 
    phone: "+1 234 567 8900",
    location: "New York, USA",
    status: "Active", 
    role: "User",
    joined: "Jan 15, 2026",
    lastActive: "2 hours ago"
  },
  { 
    id: 2, 
    name: "Jane Smith", 
    email: "jane@example.com", 
    phone: "+1 234 567 8901",
    location: "London, UK",
    status: "Active", 
    role: "Premium",
    joined: "Feb 20, 2026",
    lastActive: "1 hour ago"
  },
  { 
    id: 3, 
    name: "Bob Johnson", 
    email: "bob@example.com", 
    phone: "+1 234 567 8902",
    location: "Toronto, Canada",
    status: "Inactive", 
    role: "User",
    joined: "Mar 5, 2026",
    lastActive: "3 days ago"
  },
  { 
    id: 4, 
    name: "Alice Brown", 
    email: "alice@example.com", 
    phone: "+1 234 567 8903",
    location: "Sydney, Australia",
    status: "Active", 
    role: "Premium",
    joined: "Mar 10, 2026",
    lastActive: "5 minutes ago"
  },
  { 
    id: 5, 
    name: "Charlie Wilson", 
    email: "charlie@example.com", 
    phone: "+1 234 567 8904",
    location: "Berlin, Germany",
    status: "Pending", 
    role: "User",
    joined: "Apr 1, 2026",
    lastActive: "Never"
  },
];

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialUsers);

  const addUser = (user: User) => {
    setUsers((prev) => [user, ...prev]);
  };

  const updateUser = (id: number, updatedData: Partial<User>) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...updatedData } : user))
    );
  };

  const deleteUser = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUsers must be used within UserProvider");
  }
  return context;
}
