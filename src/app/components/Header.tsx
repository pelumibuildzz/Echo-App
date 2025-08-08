'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import { ChevronDown, LayoutDashboard, LogOut } from 'lucide-react';

export default function Header() {
  const { user, logout: storeLogout } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const logout = useCallback(() => {
    storeLogout();
    router.push('/login');
  }, [storeLogout, router]);

  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  // Close dropdown when clicking outside
  const closeDropdown = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  return (
    <header className="relative z-10 w-full flex justify-between bg-primary-light items-center p-4 md:p-5 shadow-sm">
      <Link href="/">
        <div className="flex items-center">
          <Image 
            src="/logo.jpg" 
            alt="User" 
            width={40} 
            height={40}
            className="object-cover rounded-md"
          />
          <div className="text-2xl font-bold text-black ml-2">Echo</div>
        </div>
      </Link>
      
      <div className="flex items-center space-x-4">
        {user ? (
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-sm text-right">
              <div className="font-medium">Welcome back!</div>
              <div>{user.name}</div>
            </div>
            <div className="relative">
              <button 
                onClick={toggleDropdown}
                className="flex items-center focus:outline-none"
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary transition-all">
                  <Image 
                    src="/logo.jpg" 
                    alt="User" 
                    width={40} 
                    height={40}
                    className="object-cover"
                  />
                </div>
                <ChevronDown 
                  className={`ml-1 h-5 w-5 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isDropdownOpen && (
                <>
                  {/* Backdrop to detect outside clicks */}
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={closeDropdown}
                    aria-hidden="true"
                  />
                  
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg py-2 z-20 
                      origin-top-right transform transition-all duration-200 ease-in-out"
                  >
                    
                    {user.role === 'council' && (
                      <Link
                        href="/dashboard"
                        className="flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        onClick={closeDropdown}
                      >
                        <LayoutDashboard className="w-5 h-5 mr-3 text-gray-500" />
                        Dashboard
                      </Link>
                    )}
                    
                    <div className="border-t border-gray-100 my-1"></div>
                    
                    <button
                      onClick={() => {
                        closeDropdown();
                        logout();
                      }}
                      className="flex items-center w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-gray-100 transition-colors"
                    >
                      <LogOut className="w-5 h-5 mr-3 text-red-500" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        ) : pathname === '/login' ? (
          <button 
            onClick={() => router.push('/signup')}
            className="py-2 px-5 rounded-lg bg-primary/80 text-white hover:bg-primary transition-colors shadow-sm hover:shadow-md"
          >
            Sign up
          </button>
        ) : (
          <button 
            onClick={() => router.push('/login')}
            className="py-2 px-5 rounded-lg bg-primary/80 text-white hover:bg-primary transition-colors shadow-sm hover:shadow-md"
          >
            Sign in
          </button>
        )}
      </div>
    </header>
  );
}