// Redirection vers la locale par défaut (fr)
import { redirect } from 'next/navigation';

// Désactiver le pré-rendu pour cette page (elle fait juste un redirect)
export const dynamic = 'force-dynamic';

export default function RootPage() {
  redirect('/fr');
}






