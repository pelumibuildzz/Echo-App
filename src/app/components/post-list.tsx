import { Petition } from "@/types/petition";
import PostCard from "./post-card";
import { useState, useEffect } from "react";

interface PostListsProps {
  petitions: Petition[];
}

function PostLists({ petitions }: PostListsProps) {
  const [updatedPetitions, setUpdatedPetitions] = useState<Petition[]>(petitions);
  
  useEffect(() => {
    setUpdatedPetitions(petitions);
  }, [petitions]);

  // Sort petitions by votes to get top 3
  const topPetitions = [...updatedPetitions]
    .sort((a, b) => (b.votes || 0) - (a.votes || 0))
    .slice(0, 3);
  
  // Other petitions (excluding top 3)
  const otherPetitions = updatedPetitions.filter(
    petition => !topPetitions.map(p => p._id).includes(petition._id)
  );

  const handleVoteChange = (petitionId: string, newVoteCount: number) => {
    setUpdatedPetitions(prev => 
      prev.map(petition => 
        petition._id === petitionId 
          ? { ...petition, votes: newVoteCount } 
          : petition
      )
    );
  };

  return (
    <div className="md:col-span-9">
      {/* Top 3 Section */}
      {topPetitions.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center mb-6">
            <h3 className="text-xl font-bold">TOP 3</h3>
            <span className="ml-2 text-sm text-gray-500">Most Popular Petitions</span>
          </div>
          
          {topPetitions.map((petition, index) => (
            <PostCard 
              key={petition._id} 
              petition={petition} 
              isTopRanked={true}
              rank={index + 1}
              onVoteChange={handleVoteChange}
            />
          ))}
        </div>
      )}

      {/* All Petitions Section */}
      <div className="mb-4">
        <div className="flex items-center mb-6">
          <h3 className="text-xl font-bold">All Petitions</h3>
          <span className="ml-2 text-sm text-gray-500">{updatedPetitions.length} total</span>
        </div>
        
        {otherPetitions.length > 0 ? (
          otherPetitions.map(petition => (
            <PostCard 
              key={petition._id} 
              petition={petition} 
              onVoteChange={handleVoteChange}
            />
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            {topPetitions.length > 0 
              ? "No additional petitions found"
              : "No petitions found"}
          </div>
        )}
      </div>
    </div>
  );
}

export default PostLists;