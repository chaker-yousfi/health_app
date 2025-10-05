import { Service } from './types';

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const HEALTHCARE_SERVICES: Service[] = [
  {
    id: 'rpm',
    name: 'Remote Patient Monitoring',
    icon: '🩺',
    description: 'Track chronic conditions with smart devices',
    category: 'monitoring'
  },
  {
    id: 'telehealth',
    name: 'Telehealth / Virtual Care',
    icon: '💻',
    description: 'Connect with doctors online',
    category: 'consultation'
  },
  {
    id: 'insurance',
    name: 'Insurance Enrollment',
    icon: '🛡️',
    description: 'Find the right health insurance',
    category: 'insurance'
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy Savings',
    icon: '💊',
    description: 'Save on prescription medications',
    category: 'pharmacy'
  },
  {
    id: 'wellness',
    name: 'Wellness Programs',
    icon: '🌟',
    description: 'Weight management & prevention',
    category: 'wellness'
  },
  {
    id: 'emergency',
    name: 'Emergency Screening',
    icon: '🚨',
    description: 'Immediate health concern triage',
    category: 'emergency'
  }
];

export const WELCOME_MESSAGE = "Hello! I'm your HealthSmart Assistant.\n\nI'm here to help you find the right healthcare services for your needs. You can explore the services below or just tell me what you're looking for!";
