import { api } from "./api";

export interface TaskPayload {
  title: string;
  campaignId: string;
}

export interface Task {
  _id: string;
  title: string;
  status: "pending" | "in_progress" | "done";
  campaignId: any;
  createdAt: string;
}

/* CREATE */
export const createTask = (data: TaskPayload) =>
  api<Task>("/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  });

/* LIST */
export const getTasks = () =>
  api<Task[]>("/tasks");
