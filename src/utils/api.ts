import { Petition, PetitionCategory } from "@/types/petition";
import config from "@/config";

const API_URL = config.apiUrl;

export async function fetchPetitions(category?: string): Promise<Petition[]> {
  try {
    const url = category && category !== 'All Announcement' 
      ? `${API_URL}/petitions?category=${category}`
      : `${API_URL}/petitions`;
      
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Failed to fetch petitions');
    }
    
    const data = await response.json();
    return data.success ? data.data : [];
  } catch (error) {
    console.error('Error fetching petitions:', error);
    return [];
  }
}

export async function fetchPetitionById(id: string): Promise<Petition | null> {
  try {
    const response = await fetch(`${API_URL}/petitions/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch petition');
    }
    
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching petition:', error);
    return null;
  }
}

export async function createPetition({ title, category, description }: { 
  title: string; 
  category: PetitionCategory; 
  description: string; 
}): Promise<any> {
  try {
    const response = await fetch(`${API_URL}/petitions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ title, category, description }),
    });
    if (!response.ok) {
      throw new Error('Failed to create petition');
    }
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error creating petition:', error);
    throw error;
  }
} 

export async function createVote(petitionId: string, userId: string): Promise<any> {
  try {
    const response = await fetch(`${API_URL}/votes/${petitionId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ userid: userId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to create vote');
    }
    
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error creating vote:', error);
    throw error;
  }
}

export async function deleteVote(petitionId: string, userId: string): Promise<any> {
  try {
    const response = await fetch(`${API_URL}/votes/${petitionId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ userid: userId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete vote');
    }
    
    const data = await response.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error deleting vote:', error);
    throw error;
  }
} 

export async function checkUserVote(petitionId: string): Promise<boolean> {
  try {
    if (!localStorage.getItem('token')) {
      return false;
    }
    
    const response = await fetch(`${API_URL}/votes/check/${petitionId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to check vote status');
    }
    
    const data = await response.json();
    return data.success && data.data === true;
  } catch (error) {
    console.error('Error checking vote status:', error);
    return false;
  }
}

export async function getUserData(userId: string): Promise<string | undefined> {
  try {
    if (!userId) {
      return undefined;
    }
    
    const response = await fetch(`${API_URL}/auth/${userId}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }
    
    const data = await response.json();
    return data.success ? data.data.name : undefined;
  } catch (error) {
    console.error('Error fetching user data:', error);
    return undefined;
  }
} 