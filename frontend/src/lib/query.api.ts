export type QueryStatus = "pending" | "in progress" | "answered" | "closed";
export type QueryUrgency = "Low" | "Medium" | "High" | "Critical";
export type QueryCategory =
  | "Legal aid"
  | "startup"
  | "ADR"
  | "property dispute"
  | "miscellaneous";

export interface FileMetadata {
  filename: string;
  url: string;
  mimetype: string;
  size: number;
}

// This strict interface remains unchanged for use in other functions.
export interface Query {
  _id: string;
  fullName: string;
  email: string;
  phone: number;
  location: string;
  issueCategory: QueryCategory;
  subject: string;
  question: string;
  urgencyLevel: QueryUrgency;
  status: QueryStatus;
  document?: FileMetadata;
  tags: string;
  answer?: string;
  createdAt?: string;
  updatedAt?: string;
}

// 👇 NEW: A flexible type specifically for the createQuery function's input.
export type CreateQueryInput = Omit<Query, "_id" | "createdAt" | "updatedAt" | "answer" | "status" | "issueCategory" | "urgencyLevel"> & {
  issueCategory: string; // Accepts any string
  urgencyLevel: string;  // Accepts any string
};


const API_URL = "http://localhost:3000/api/queries";

export const fetchQueries = async (): Promise<Query[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch queries");
  return res.json();
};

export const fetchQuery = async (id: string): Promise<Query> => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch query");
  return res.json();
};

export const createQuery = async (
  query: CreateQueryInput
): Promise<Query> => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(query),
  });
  if (!res.ok) throw new Error("Failed to create query");
  return res.json();
};



export const updateQuery = async (
  id: string,
  query: Partial<Query>
): Promise<Query> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(query),
  });
  if (!res.ok) throw new Error("Failed to update query");
  return res.json();
};

export const answerQuery = async (
  id: string,
  answer: string
): Promise<Query> => {
  const res = await fetch(`${API_URL}/${id}/answer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answer }),
  });
  if (!res.ok) throw new Error("Failed to send answer");
  return res.json();
};

export const deleteQuery = async (id: string): Promise<{ success: boolean }> => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete query");
  return res.json();
};