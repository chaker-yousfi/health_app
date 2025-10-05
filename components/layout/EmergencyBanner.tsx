import { Phone } from 'lucide-react';

export const EmergencyBanner = () => {
  return (
    <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 text-center text-sm shadow-lg">
      <div className="flex items-center justify-center space-x-2">
        <Phone className="w-5 h-5 animate-pulse" />
        <span className="font-semibold">Medical Emergency? Call 911 Immediately</span>
      </div>
    </div>
  );
};

