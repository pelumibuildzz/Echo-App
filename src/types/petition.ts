export interface Petition {
  _id: string;
  title: string;
  category: PetitionCategory;
  description: string;
  status: PetitionStatus;
  creator: string; // MongoDB ObjectId as string
  votes: number;
  telegramPollId?: string;
  createdAt: string;
}

export type PetitionCategory = 'academic' | 'college' | 'hall' | 'chapel' | 'general';

export type PetitionStatus = 'submitted' | 'top_3' | 'under_review' | 'approved' | 'rejected'; 