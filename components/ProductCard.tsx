'use client';

// Composant carte produit/service
import Image from 'next/image';

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
}

export default function ProductCard({ title, description, image }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-primary-100 group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary-800 mb-3 group-hover:text-accent-600 transition-colors">
          {title}
        </h3>
        <p className="text-primary-600 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}






