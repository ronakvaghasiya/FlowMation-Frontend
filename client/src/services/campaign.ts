import { api } from "./api";

export interface CampaignPayload {
  name: string;
  service: string;
  targetClient: string;
  channels: string[];
  budget: number;
}

export interface Campaign extends CampaignPayload {
  _id: string;
  createdAt: string;
}

/* CREATE */
export const createCampaign = (data: CampaignPayload) => {
    console.log("🚀 ~ createCampaign ~ data:", data)
    return api<Campaign>("/campaigns", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/* LIST */
export const getCampaigns = () =>
  api<Campaign[]>("/campaigns");

/* DETAIL */
export const getCampaignById = (id: string) =>
  api<Campaign>(`/campaigns/${id}`);

/* UPDATE */
export const updateCampaign = (id: string, data: Partial<CampaignPayload>) =>
  api<Campaign>(`/campaigns/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

/* DELETE (CASCADE TASK DELETE) */
export const deleteCampaign = (id: string) =>
  api(`/campaigns/${id}`, {
    method: "DELETE",
  });
