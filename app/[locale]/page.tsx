// Page d'accueil avec plusieurs sections
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Mission from '@/components/sections/Mission';
import Values from '@/components/sections/Values';
import Vision from '@/components/sections/Vision';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <div className="w-full">
      {/* Section Hero - Première impression */}
      <Hero />
      
      {/* Section Services - Présentation des deux pôles */}
      <Services />
      
      {/* Section Mission */}
      <Mission />
      
      {/* Section Valeurs */}
      <Values />
      
      {/* Section Vision */}
      <Vision />
      
      {/* Section Call to Action */}
      <CTA />
    </div>
  );
}

