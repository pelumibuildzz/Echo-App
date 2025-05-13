'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen max-w-screen w-full relative bg-background">      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-6 md:py-3">
        {/* Feed Nav */}
        <div className="p-4 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Wave Feed</h2>
            
            <button className="flex items-center space-x-2 bg-primary hover:bg-primary-light text-white py-2 px-4 rounded-lg transition-colors">
              <span>Create Wave</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                {/* Plus Sign Icon */}
              </svg>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6 gap-x-20">
          <div className="md:col-span-3">
            <div className="bg-primary backdrop-blur-sm rounded-2xl shadow-md p-4">
              <h3 className="text-lg font-medium mb-4">Category</h3>
              <ul className="space-y-2">
                <li className="p-2 bg-background rounded-lg font-medium flex items-center">
                  <Link href={"/"}>All Announcement <span className="ml-auto bg-primary text-background w-6 h-6 flex items-center justify-center rounded-full text-sm">8</span></Link>
                </li>
                <li className="p-2 hover:bg-gray-100 rounded-lg flex items-center transition-colors">
                  General
                </li>
                <li className="p-2 hover:bg-gray-100 rounded-lg flex items-center transition-colors">
                  Academics
                </li>
                <li className="p-2 hover:bg-gray-100 rounded-lg flex items-center transition-colors">
                  Chapel
                </li>
                <li className="p-2 hover:bg-gray-100 rounded-lg flex items-center transition-colors">
                  College
                </li>
                <li className="p-2 hover:bg-gray-100 rounded-lg flex items-center transition-colors">
                  Hall
                </li>
              </ul>
            </div>
          </div>

          {/* Posts */}
          <div className="md:col-span-9">
            <div className="mb-4">
              <div className="flex items-center mb-6">
                <h3 className="text-xl font-bold">TOP 3</h3>
                <span className="ml-2 text-sm text-gray-500">06 Day 09 hr 15 min</span>
              </div>
              
              {/* Post 1 */}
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
              
              {/* Post 2 */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md p-4">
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
                      <h4 className="font-medium">Addisi Joy</h4>
                      <p className="text-sm text-gray-500">Mar 01, 11:00 am</p>
                    </div>
                  </div>
                  <div className="bg-gray-100 text-gray-700 text-sm py-1 px-3 rounded-full flex items-center">
                    <span className="mr-1 text-yellow-500">•</span>
                    <span>Top 3</span>
                  </div>
                </div>
                
                <div className="mb-3">
                  <div className="flex items-center mb-1">
                    <span className="text-blue-500 mr-2">📝</span>
                    <span className="text-gray-600">General</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Increase Wi-Fi Coverage and Speed on Campus</h3>
                  <p className="text-gray-700">
                    Many students struggle with poor Wi-Fi connectivity in certain areas of the campus, which hinders their ability to access online 
                    resources, complete assignments, and participate in online discussions. By improving Wi-Fi coverage and speed throughout the 
                    campus, we can ensure that all students have reliable internet access, fostering a more productive and connected learning 
                    environment.
                  </p>
                </div>
                
                <div className="flex justify-between items-center">
                  <button className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-4 rounded-full transition-colors">
                    <span>Surge</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                    </svg>
                  </button>
                  <span className="text-sm text-gray-500">128 Surge</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}