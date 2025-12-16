// Page Import-Export
'use client';
import { useTranslations } from 'next-intl';
import ProductCard from '@/components/ProductCard';

export default function ImportExportPage() {
  const t = useTranslations('importExport');

  const products = [
    {
      title: t('products.rice.title'),
      description: t('products.rice.description'),
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop',
    },
    {
      title: t('products.oils.title'),
      description: t('products.oils.description'),
      image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&h=400&fit=crop',
    },
    {
      title: t('products.fruits.title'),
      description: t('products.fruits.description'),
      image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&h=400&fit=crop',
    },
    {
      title: t('products.food.title'),
      description: t('products.food.description'),
      image: 'https://gpc-logistics.fr/wp-content/uploads/2024/06/Produits-Emilia.png', // Produits alimentaires locaux
    },
    {
      title: t('products.logistics.title'),
      description: t('products.logistics.description'),
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-800 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-primary-600 mb-2 italic">
            {t('subtitle')}
          </p>
          <p className="text-lg text-primary-700 max-w-3xl mx-auto mt-6">
            {t('description')}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary-800 mb-12">
            {t('products.title')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                title={product.title}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

