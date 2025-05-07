'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
        {isLoggedIn ? (
          <div className="flex items-center space-x-2">
            <div className="hidden md:block text-sm text-right">
              <div className="font-medium">Welcome back!</div>
              <div>Osagumwenro Ugbo</div>
            </div>
            <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden">
              <Image 
                src="/logo.jpg" 
                alt="User" 
                width={40} 
                height={40}
                className="object-cover"
              />
            </div>
          </div>
        ) : (
          <Link 
            href="/login"
            className="py-2 px-4 rounded-lg bg-primary text-white hover:bg-primary-light transition-colors"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}