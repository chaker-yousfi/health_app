import { Heart, Sparkles } from "lucide-react";
import { Navigation } from "./Navigation";

interface HeaderProps {
  isConnected: boolean;
}

export const Header = ({ isConnected }: HeaderProps) => {
  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2 font-heading">
                  HealthSmart Assistant
                  <Sparkles className="w-4 h-4 text-yellow-500" />
                </h1>
                {/* <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {isConnected ? 'Connected' : 'Offline'} • AI-Powered Navigation
                  </p>
                </div> */}
              </div>
            </div>
            {/* <button className="hidden sm:block px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all text-sm font-semibold shadow-md hover:shadow-lg">
              Get Started
            </button> */}
            <Navigation />
          </div>
        </div>
      </header>
    </>
  );
};
