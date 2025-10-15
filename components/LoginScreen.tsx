import React, { useState } from 'react';
import { GoogleIcon, FacebookIcon } from './Icons';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-white via-sky-100 to-amber-100 p-4">
      <div className="w-full max-w-sm mx-auto bg-white/50 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-amber-600 mb-2">🌿</h1>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? 'Welcome Back' : 'Join the Path'}
        </h2>

        <form onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }}>
          {!isLogin && (
            <div className="mb-4">
              <input type="text" placeholder="Username" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>
          )}
          <div className="mb-4">
            <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          <div className="mb-4">
            <input type="password" placeholder="Password" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400" />
          </div>
          {!isLogin && (
            <div className="mb-6">
              <input type="password" placeholder="Confirm Password" className="w-full px-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>
          )}
          <button type="submit" className="w-full bg-amber-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-600 transition duration-300 shadow-md">
            {isLogin ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-500">OR</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <div className="flex space-x-4">
          <button onClick={onLoginSuccess} className="flex-1 flex items-center justify-center py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition duration-200">
            <GoogleIcon className="w-6 h-6 mr-2" />
            <span className="font-semibold text-gray-700">Google</span>
          </button>
          <button onClick={onLoginSuccess} className="flex-1 flex items-center justify-center py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200">
            <FacebookIcon className="w-6 h-6 mr-2" />
            <span className="font-semibold">Facebook</span>
          </button>
        </div>

        <p className="mt-8 text-center text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-amber-600 hover:text-amber-700 ml-1">
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
