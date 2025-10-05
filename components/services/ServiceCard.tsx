import { Service } from '@/lib/types';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
}

export const ServiceCard = ({ service, onSelect }: ServiceCardProps) => {
  return (
    <button
      onClick={() => onSelect(service)}
      className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-400 text-left group transform hover:-translate-y-1"
    >
      <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
        {service.icon}
      </div>
      <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-blue-600 transition-colors font-heading">
        {service.name}
      </h3>
      <p className="text-xs text-gray-600 leading-relaxed">
        {service.description}
      </p>
    </button>
  );
};