'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';

interface Service {
  id: string;
  icon: string;
  titleKey: string;
  descriptionKey: string;
}

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const t = useTranslations('services');
  const locale = useLocale();

  const title = t(`${service.titleKey}.title`);
  const description = t(`${service.titleKey}.description`);

  return (
    <Link
      href={`/${locale}/services/${service.id}`}
      className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 block"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
        <svg
          className="w-8 h-8 text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={service.icon}
          />
        </svg>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </Link>
  );
}