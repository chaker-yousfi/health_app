"use client";

import { HEALTHCARE_SERVICES } from "@/lib/constants";
import { Service } from "@/lib/types";

export default function ServicesPage() {
  const handleServiceClick = (service: Service) => {
    // Handle service click - could navigate to service details or show more info
    console.log("Selected service:", service);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Our Healthcare Services
          </h1>
          <div className="prose max-w-none">
            <p className="text-lg text-gray-600 mb-8">
              Comprehensive healthcare services designed to meet all your
              medical needs. From primary care to specialized treatments, we're
              here to support your health journey.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {HEALTHCARE_SERVICES.map((service) => (
                <div
                  key={service.id}
                  onClick={() => handleServiceClick(service)}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-400 cursor-pointer group transform hover:-translate-y-1"
                >
                  <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-blue-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
