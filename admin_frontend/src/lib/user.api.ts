export type User = {
  _id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  status: string;
  lastActive?: string;
  queriesCount?: number;
  createdAt?: string;
  updatedAt?: string;
};

const API_URL = "http://localhost:3000/api/user";

export const fetchUsers = async (): Promise<User[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

export const fetchUser = async (id: string): Promise<User> => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
};

export const createUser = async (user: Omit<User, "_id">): Promise<User> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Failed to create user");
  return res.json();
};

export const updateUser = async (id: string, user: Partial<User>): Promise<User> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  if (!res.ok) throw new Error("Failed to update user");
  return res.json();
};

export const deleteUser = async (id: string): Promise<{ message: string }> => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete user");
  return res.json();
};