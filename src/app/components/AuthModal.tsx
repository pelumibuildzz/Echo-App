import Link from 'next/link';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-[url('/backdrop.jpg')] bg-cover transition-opacity" onClick={onClose}></div>

        {/* Modal content */}
        <div className="relative z-10 w-full max-w-5xl rounded-[2rem] bg-white/95 backdrop-blur-sm shadow-2xl border border-white/20 overflow-hidden flex flex-col md:flex-row">
          {/* Left Section */}
          <div className="w-full md:w-1/2 bg-primary-light p-8 md:p-12 flex flex-col justify-center items-center text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[url('/pattern.png')] bg-repeat opacity-20"></div>
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold text-black">Bridge Gap Between</h2>
                <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
              </div>
              
              <div className="space-y-3">
                <h2 className="text-2xl md:text-3xl text-black font-medium">Students</h2>
                <h2 className="text-xl md:text-2xl text-black">and</h2>
                <h2 className="text-2xl md:text-3xl text-black font-medium">Management</h2>
              </div>
              
              {/* Enhanced Circular Design */}
              <div className="relative w-40 h-40 mx-auto mt-12 transform hover:scale-105 transition-transform duration-500">
                <div className="absolute inset-0 bg-primary rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute inset-4 bg-primary rounded-full opacity-40 animate-pulse delay-75"></div>
                <div className="absolute inset-8 bg-primary rounded-full opacity-60 animate-pulse delay-150"></div>
                <div className="absolute inset-12 bg-primary rounded-full animate-pulse delay-300"></div>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-white">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <span className="text-gray-500 text-xl">×</span>
            </button>

            <div className="max-w-md mx-auto w-full space-y-8">
              {/* Content */}
              <div className="text-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl md:text-4xl font-bold text-black">Echo</h1>
                  <h2 className="text-xl md:text-2xl font-medium text-primary">Your Voice at CU</h2>
                  <p className="text-gray-600 mt-2">Create waves, rally support, track change</p>
                </div>

                {/* Authentication Links */}
                <div className="space-y-4 pt-8">
                  <Link 
                    href="/signup" 
                    className="block w-full py-3 px-6 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg"
                  >
                    Create an Account
                  </Link>
                  
                  <div className="relative py-3">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-gray-500">or</span>
                    </div>
                  </div>

                  <Link 
                    href="/login" 
                    className="block w-full py-3 px-6 rounded-xl border-2 border-gray-200 text-black font-medium hover:border-[#F49B31]/30 hover:bg-primary/5 transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    Sign In
                  </Link>
                </div>

                {/* Terms and Privacy */}
                <div className="text-sm text-gray-500 pt-6 space-y-4">
                  <p>By creating an account, you agree to Echo</p>
                  <p className="space-x-1">
                    <Link href="/terms" className="text-primary hover:text-primary-light transition-colors duration-300">Terms of Use</Link>
                    <span>and</span>
                    <Link href="/privacy" className="text-primary hover:text-primary-light transition-colors duration-300">Privacy Policy</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}