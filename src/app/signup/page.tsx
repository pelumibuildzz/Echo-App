'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useAuthStore } from '@/stores/useAuthStore';
import { Mail, Lock } from 'lucide-react';

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const register = useAuthStore(state => state.register);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register({ name, email, password });
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to sign up');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[url(/backdrop.jpg)] bg-cover bg-center">
      <div className="m-auto w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden p-3">
        <div className="flex flex-col md:flex-row">
          {/* Left side - CTA */}
          <div className="w-full md:w-1/2 bg-primary-light rounded-2xl p-12 flex flex-col justify-center relative">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-2">Bridge Gap Between</h2>
              <div className="flex flex-col items-center">
                <span className="text-2xl mb-1">Students</span>
                <span className="text-2xl mb-8">and</span>
                <div className="w-56 h-56 bg-[#EF6E0B]/15 rounded-full flex items-center justify-center mb-8">
                  <div className="w-40 h-40 bg-[#EF6E0B]/40 rounded-full flex items-center justify-center">
                    <div className="w-24 h-24 bg-[#EF6E0B]/70 rounded-full flex items-center justify-center">
                      <div className="w-12 h-12 bg-[#EF6E0B]/90 rounded-full"></div>
                    </div>
                  </div>
                </div>
                <span className="text-2xl font-bold">Management</span>
              </div>
            </div>
          </div>

          {/* Right side - Signup form */}
          <div className="w-full md:w-1/2 p-12">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-4xl font-bold text-center ">Sign Up for Echo</h2>
            </div>
            
            <p className="text-neutral-500 mb-8 text-center">Create your account to start making waves</p>
            
            <form onSubmit={handleSubmit}>
              {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
              
              <div className="mb-4">
                <div className="flex items-center border rounded-md p-2">
                  <span className="text-primary mr-2">
                    <Mail className="h-5 w-5" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter Name..."
                    className="w-full outline-none bg-transparent"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center border rounded-md p-2">
                  <span className="text-primary mr-2">
                    <Mail className="h-5 w-5" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email..."
                    className="w-full outline-none bg-transparent"
                    required
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center border rounded-md p-2">
                  <span className="text-primary mr-2">
                    <Lock className="h-5 w-5" />
                  </span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password..."
                    className="w-full outline-none bg-transparent"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-6 gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="col-span-6 bg-primary hover:bg-primary-light text-white py-3 px-4 rounded-md flex justify-center transition-colors"
                >
                  {loading ? 'Signing up...' : 'Sign Up'}
                </button>
              </div>
            </form>
            
            <p className="mt-8 text-sm text-center text-neutral-600">
              By creating an account, you agree to Echo
              <br />
              <Link href="/terms" className="text-primary hover:underline">Terms of Use</Link>, 
              <Link href="/privacy" className="text-primary hover:underline"> Privacy Policy</Link>
            </p>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-600">
                Already have an account? 
                <Link href="/login" className="ml-1 text-primary hover:underline">
                  Log In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 