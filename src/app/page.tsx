'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PostLists from './components/post-list';
import { fetchPetitions } from '@/utils/api';
import { Petition, PetitionCategory } from '@/types/petition';
import { Plus } from 'lucide-react';

export default function Home() {
  const [petitions, setPetitions] = useState<Petition[]>([]);
  const [filteredPetitions, setFilteredPetitions] = useState<Petition[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All Announcement');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Define categories with All Announcement option
  const categories = ['All Announcement', 'academic', 'college', 'hall', 'chapel', 'general'];
  
  // Category count map
  const getCategoryCount = (category: string): number => {
    if (category === 'All Announcement') {
      return petitions.length;
    }
    return petitions.filter(petition => petition.category === category).length;
  };

  // Fetch petitions
  useEffect(() => {
    const getPetitions = async () => {
      setIsLoading(true);
      try {
        const data = await fetchPetitions();
        setPetitions(data);
        setFilteredPetitions(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch petitions. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    getPetitions();
  }, []);

  // Filter petitions when category changes
  useEffect(() => {
    if (selectedCategory === 'All Announcement') {
      setFilteredPetitions(petitions);
    } else {
      const filtered = petitions.filter(petition => 
        petition.category === selectedCategory
      );
      setFilteredPetitions(filtered);
    }
  }, [selectedCategory, petitions]);

  // Handle category selection
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
  };

  // Category display names (capitalize first letter)
  const getCategoryDisplayName = (category: string): string => {
    if (category === 'All Announcement') return category;
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <main className="min-h-screen max-w-screen w-full relative bg-background z-0">      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-3">
        {/* Feed Nav */}
        <div className="p-4 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Wave Feed</h2>
            
            <Link className="flex items-center space-x-2 bg-primary hover:bg-primary-light text-white py-2 px-4 rounded-lg transition-colors"
              href={"/create-wave"}
            >
              <span>Create Wave</span>
              <Plus size={16} />
            </Link>
          </div>
        </div>

        {/* Categories and Posts */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 gap-x-20">
          {/* Categories */}
          <div className="md:col-span-3">
            <div className="bg-primary backdrop-blur-sm rounded-2xl shadow-md p-4">
              <h3 className="text-lg font-medium mb-4">Category</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li 
                    key={category}
                    onClick={() => handleCategorySelect(category)}
                    className={`p-2 ${
                      selectedCategory === category 
                        ? 'bg-background rounded-lg font-medium' 
                        : 'hover:bg-gray-100 rounded-lg'
                    } flex items-center transition-colors cursor-pointer`}
                  >
                    {getCategoryDisplayName(category)} 
                    <span className={`ml-auto ${
                      selectedCategory === category 
                        ? 'bg-primary text-background' 
                        : 'bg-gray-200 text-gray-700'
                    } w-6 h-6 flex items-center justify-center rounded-full text-sm`}>
                      {getCategoryCount(category)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Posts */}
          {isLoading ? (
            <div className="md:col-span-9 flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : error ? (
            <div className="md:col-span-9 flex justify-center items-center h-64">
              <div className="text-red-500">{error}</div>
            </div>
          ) : (
            <PostLists petitions={filteredPetitions} />
          )}
        </div>
      </div>
    </main>
  );
}