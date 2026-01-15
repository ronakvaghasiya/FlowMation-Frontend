import { api } from "./api";

export interface Flow {
  _id: string;
  name: string;
  userId: string;
}

export const getFlows = (userId: string) =>
  api<Flow[]>(`/flows/${userId}`);

export const createFlow = (name: string) =>
  api<Flow>("/flows", {
    method: "POST",
    body: JSON.stringify({ name }),
  });
