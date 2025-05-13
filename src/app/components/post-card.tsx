import Link from 'next/link';
import Image from 'next/image';

function PostCard() {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-4 mb-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <div className="h-12 w-12 rounded-full overflow-hidden mr-3">
              <Image 
                src="/logo.jpg" 
                alt="User" 
                width={48} 
                height={48}
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="font-medium">Fadahunsi Oluwapelumi</h4>
              <p className="text-sm text-gray-500">Feb 29, 09:30 pm</p>
            </div>
          </div>
          <div className="bg-gray-100 text-gray-700 text-sm py-1 px-3 rounded-full flex items-center">
            <span className="mr-1 text-yellow-500">•</span>
            <span>Top 3</span>
          </div>
        </div>
        
        <div className="mb-3">
          <div className="flex items-center mb-1">
            <span className="text-orange-500 mr-2">🏛️</span>
            <span className="text-gray-600">College</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Enhance the Microphone System in EIE Large Classroom</h3>
          <p className="text-gray-700">
            The current microphone system in the EIE large classroom is unreliable and frequently malfunctions. This issue significantly affects the 
            students seated at the back of the room, as they struggle to hear the lecturer's voice clearly. As a result, there's a noticeable divide in 
            the class: students at the front can follow the lecture without difficulty, while those at the back are left behind, unable to keep up with 
            the material being taught. This situation not only hampers the learning experience for a large portion of the class but also creates an 
            unequal learning environment.
          </p>
        </div>
        
        <div className="flex justify-between items-center">
          <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-4 rounded-full transition-colors">
            <span>Surge</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
          </button>
          <span className="text-sm text-gray-500">192 Surge</span>
        </div>
    </div>
  )
}

export default PostCard