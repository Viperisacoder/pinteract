export type Pin = {
  id: string;
  x: number; // 0-1 normalized
  y: number; // 0-1 normalized
  color: string;
  comment: string;
  referenceImage?: string; // URL to reference image (optional)
};

export type Project = {
  id: string;
  name: string;
  imageUrl: string;
  pins: Pin[];
  createdAt: string;
};

export type User = {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
};
