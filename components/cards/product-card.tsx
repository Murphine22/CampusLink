import { Heart, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  title: string;
  price: string;
  image: string;
  seller: string;
  verified: boolean;
  condition: string;
}

export function ProductCard({
  title,
  price,
  image,
  seller,
  verified,
  condition,
}: ProductCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48 overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title}
          className="h-full w-full object-cover hover:scale-105 transition-transform"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-slate-200 text-slate-800 border-0">
            {condition}
          </Badge>
        </div>
        <button className="absolute top-3 right-3 rounded-full bg-white p-2 shadow-sm hover:bg-gray-100">
          <Heart className="h-5 w-5 text-gray-400" />
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="mb-2 font-semibold text-foreground truncate">{title}</h3>
        <p className="mb-1 text-lg font-bold text-primary">{price}</p>
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">{seller}</p>
          {verified && (
            <CheckCircle className="h-4 w-4 text-emerald-600" />
          )}
        </div>
      </div>
    </div>
  );
}
