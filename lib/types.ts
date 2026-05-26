export type Project = {
  id: string;
  title: string;
  description: string;
  service_url: string;
  owner_id: string;
  owner_email: string;
  created_at: string;
  updated_at: string;
};

export type ActionState = {
  ok?: boolean;
  message?: string;
};
