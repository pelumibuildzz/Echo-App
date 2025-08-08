import Link from 'next/link';
import Image from 'next/image';
import { Petition } from '@/types/petition';
import { formatDistanceToNow } from 'date-fns';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createVote, deleteVote, checkUserVote, getUserData } from '@/utils/api';
import { useAuth } from '@/hooks/useAuth';

interface PostCardProps {
  petition: Petition;
  isTopRanked?: boolean;
  rank?: number;
  creatorName?: string;
  creatorImage?: string;
  onVoteChange?: (petitionId: string, newVoteCount: number) => void;
}

function PostCard({ 
  petition, 
  isTopRanked = false, 
  rank, 
  creatorName: propCreatorName, 
  creatorImage = "/logo.jpg",
  onVoteChange 
}: PostCardProps) {
  const { user, isAuthenticated } = useAuth();
  const [isVoting, setIsVoting] = useState(false);
  const [voteCount, setVoteCount] = useState(petition.votes || 0);
  const [hasVoted, setHasVoted] = useState(false);
  const [isCheckingVote, setIsCheckingVote] = useState(false);
  const checkingRef = useRef(false);
  const [creatorName, setCreatorName] = useState<string | undefined>(propCreatorName);
  const router = useRouter();
  // Check if user has already voted when component mounts
  useEffect(() => {
    const checkVoteStatus = async () => {
      // Use ref to prevent multiple checks triggering simultaneously
      if (isAuthenticated && user && !checkingRef.current) {
        checkingRef.current = true;
        setIsCheckingVote(true);
        try {
          const hasVotedStatus = await checkUserVote(petition._id);
          setHasVoted(hasVotedStatus);
        } catch (error) {
          console.error('Error checking vote status:', error);
        } finally {
          setIsCheckingVote(false);
          checkingRef.current = false;
        }
      }
      
      // Always update the vote count from the petition data
      setVoteCount(petition.votes || 0);
    };
    
    checkVoteStatus();
    // Remove isCheckingVote from dependencies to prevent infinite loop
  }, [petition._id, petition.votes, isAuthenticated, user]);

  // Fetch creator name if not provided as prop
  useEffect(() => {
    const fetchCreatorName = async () => {
      if (!propCreatorName && petition.creator) {
        try {
          const name = await getUserData(petition.creator);
          setCreatorName(name || 'Unknown User');
        } catch (error) {
          console.error('Error fetching creator name:', error);
          setCreatorName('Unknown User');
        }
      }
    };

    fetchCreatorName();
  }, [petition.creator, propCreatorName]);

  const formattedDate = petition.createdAt 
    ? formatDistanceToNow(new Date(petition.createdAt), { addSuffix: true })
    : 'Unknown date';

  const categoryEmoji = {
    'academic': '📚',
    'college': '🏛️',
    'hall': '🏠',
    'chapel': '⛪',
    'general': '📢'
  };

  const handleVote = async () => {
    if (!isAuthenticated || !user) {
      router.push('/login');
      return;
    }

    if (isVoting) return;
    
    setIsVoting(true);
    try {
      if (!hasVoted) {
        await createVote(petition._id, user.id);
        const newCount = voteCount + 1;
        setVoteCount(newCount);
        setHasVoted(true);
        if (onVoteChange) onVoteChange(petition._id, newCount);
      } else {
        await deleteVote(petition._id, user.id);
        const newCount = voteCount - 1;
        setVoteCount(newCount);
        setHasVoted(false);
        if (onVoteChange) onVoteChange(petition._id, newCount);
      }
    } catch (error) {
      console.error('Error during voting:', error);
    } finally {
      setIsVoting(false);
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-4 mb-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <div className="h-12 w-12 rounded-full overflow-hidden mr-3">
              <Image 
                src={creatorImage} 
                alt={creatorName || 'User'} 
                width={48} 
                height={48}
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-medium">{creatorName || 'Unknown User'}</h4>
              <p className="text-sm text-gray-500">{formattedDate}</p>
            </div>
          </div>
          {isTopRanked && (
            <div className="bg-gray-100 text-gray-700 text-sm py-1 px-3 rounded-full flex items-center">
              <span className="mr-1 text-yellow-500">•</span>
              <span>Top {rank}</span>
            </div>
          )}
        </div>
        
        <div className="mb-3">
          <div className="flex items-center mb-1">
            <span className="text-orange-500 mr-2">
              {categoryEmoji[petition.category] || '📝'}
            </span>
            <span className="text-gray-600">{petition.category.toUpperCase()}</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">{petition.title}</h3>
          <p className="text-gray-700">
            {petition.description.length > 250 
              ? `${petition.description.substring(0, 250)}...` 
              : petition.description}
          </p>
        </div>
        
        <div className="flex justify-between items-center">
          <button 
            onClick={handleVote}
            disabled={isVoting || isCheckingVote}
            className={`flex items-center space-x-2 py-1 px-4 rounded-full transition-colors ${
              hasVoted 
                ? "bg-orange-100 hover:bg-orange-200 text-orange-700" 
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            <span>{hasVoted ? "Unsurge" : "Surge"}</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill={hasVoted ? "currentColor" : "none"} 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
          </button>
          <span className="text-sm text-gray-500">{voteCount} Surge</span>
        </div>
    </div>
  )
}

export default PostCard