'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getProductById, Product } from '@/lib/products';
import { useCartStore } from '@/lib/store';
import { useEffect, useState } from 'react';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const locale = useLocale();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (id) {
      const foundProduct = getProductById(id);
      setProduct(foundProduct || null);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
          <Link href={`/${locale}/products`} className="text-primary hover:text-primary-dark">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailContent product={product} locale={locale} />;
}

function ProductDetailContent({ product, locale }: { product: Product; locale: string }) {
  const t = useTranslations('common.buttons');
  const tSpecs = useTranslations('products.specs');
  const addToCart = useCartStore((state) => state.addToCart);

  const displayName = locale === 'ar' ? product.nameAr : product.name;
  const displayDescription = locale === 'ar' ? product.descriptionAr : product.description;

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}/products`}
          className="text-primary hover:text-primary-dark mb-6 inline-block"
        >
          ← Back to Products
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative h-96 md:h-full min-h-[400px] bg-gray-100 rounded-lg overflow-hidden">
              <Image
                src={product.image}
                alt={displayName}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  {displayName}
                </h1>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {displayDescription}
                </p>
              </div>

              <div className="border-t border-b border-gray-200 py-6">
                <div className="space-y-4">
                  {Object.entries(product.specifications).map(([key, value]) => {
                    if (!value) return null;
                    const specLabel = tSpecs(key as any) || key;
                    return (
                      <div key={key} className="flex justify-between">
                        <span className="text-gray-600 font-medium">{specLabel}:</span>
                        <span className="text-gray-900">{value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <span className="text-4xl font-bold text-primary">
                    {product.price.toLocaleString()} {tSpecs('currency')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-4 rounded-lg font-semibold text-lg transition-colors ${
                  product.inStock
                    ? 'bg-primary hover:bg-primary-dark text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {product.inStock ? t('addToCart') : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}