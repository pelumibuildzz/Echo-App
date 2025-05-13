'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useAuthStore } from '@/stores/useAuthStore';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

export default function Header() {
  const { user, logout: storeLogout } = useAuthStore();
  const router = useRouter();

  const logout = useCallback(() => {
    storeLogout();
    router.push('/login');
  }, [storeLogout, router]);

  return (
    <header className="relative z-10 w-full flex justify-between bg-primary-light items-center p-4 md:p-5">
      <div className="flex items-center">
        <Image 
          src="/logo.jpg" 
          alt="User" 
          width={40} 
          height={40}
          className="object-cover"
        />
        <div className="text-2xl font-bold text-black">Echo</div>
      </div>
      
      <div className="flex items-center space-x-4">
        {user ? (
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-sm text-right">
              <div className="font-medium">Welcome back!</div>
              <div>{user.name}</div>
            </div>
            <div className="relative group">
              <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden cursor-pointer">
                <Image 
                  src="/logo.jpg" 
                  alt="User" 
                  width={40} 
                  height={40}
                  className="object-cover"
                />
              </div>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Profile
                </Link>
                {user.role === 'council' && (
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => router.push('/login')}
            className="py-2 px-4 rounded-lg bg-primary text-white hover:bg-primary-light transition-colors"
          >
            Sign In
          </button>
        )}
      </div>

    </header>
  );
}