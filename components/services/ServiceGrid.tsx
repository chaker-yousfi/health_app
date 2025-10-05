import { Service } from '@/lib/types';
import { ServiceCard } from './ServiceCard';
import { HEALTHCARE_SERVICES } from '@/lib/constants';

interface ServiceGridProps {
  onServiceSelect: (service: Service) => void;
}

export const ServiceGrid = ({ onServiceSelect }: ServiceGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 animate-fade-in">
      {HEALTHCARE_SERVICES.map((service) => (
        <ServiceCard key={service.id} service={service} onSelect={onServiceSelect} />
      ))}
    </div>
  );
};