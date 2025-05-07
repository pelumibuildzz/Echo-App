export interface Petition {
  id: string;
  title: string;
  description: string;
  category: PetitionCategory;
  status: PetitionStatus;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: {
    name: string;
    email: string;
  };
  surgeCount?: number;
}

export type PetitionCategory = 'General' | 'Academics' | 'Chapel' | 'College' | 'Hall';
export type PetitionStatus = 'pending' | 'approved' | 'rejected';