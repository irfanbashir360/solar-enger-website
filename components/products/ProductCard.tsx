'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const t = useTranslations('common.buttons');
  const locale = useLocale();
  const tSpecs = useTranslations('products.specs');

  const displayName = locale === 'ar' ? product.nameAr : product.name;
  const displayDescription =
    locale === 'ar' ? product.descriptionAr : product.description;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <Link href={`/${locale}/products/${product.id}`}>
        <div className="relative h-64 bg-gray-100">
          <Image
            src={product.image}
            alt={displayName}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {!product.inStock && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Out of Stock
            </div>
          )}
        </div>
      </Link>

      <div className="p-6">
        <Link href={`/${locale}/products/${product.id}`}>
          <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-primary transition-colors">
            {displayName}
          </h3>
        </Link>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {displayDescription}
        </p>

        <div className="space-y-2 mb-4">
          {product.specifications.power && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{tSpecs('power')}:</span>
              <span className="font-medium text-gray-900">
                {product.specifications.power}
              </span>
            </div>
          )}
          {product.specifications.efficiency && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{tSpecs('efficiency')}:</span>
              <span className="font-medium text-gray-900">
                {product.specifications.efficiency}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold text-primary">
              {product.price.toLocaleString()} {tSpecs('currency')}
            </span>
          </div>
          <Link
            href={`/${locale}/products/${product.id}`}
            className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
          >
            {t('viewDetails')}
          </Link>
        </div>
      </div>
    </div>
  );
}