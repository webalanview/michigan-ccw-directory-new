import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { splitCounties } from "../../lib/utils";

interface CenterCardProps {
  center: {
    id: string;
    slug: string;
    name: string;
    city: string;
    county: string;
    description: string;
    phone: string;
    website: string;
    image: string;
    classes: { price: number }[];
  };
}

export default function CenterCard({ center }: CenterCardProps) {
  const minPrice = center.classes.length > 0
    ? Math.min(...center.classes.map((c) => c.price))
    : 0;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
      <div className="relative h-44 bg-gradient-to-br from-muted to-muted/80 overflow-hidden">
        <img
          src={center.image}
          alt={center.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
          ${minPrice}+
        </Badge>
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-semibold text-white text-base leading-tight drop-shadow-sm">
            {center.name}
          </h3>
        </div>
      </div>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-primary/60" />
          {center.city}, {center.county}
        </p>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{center.description}</p>
        
        <a 
          href={center.website} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 mb-4"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
          Visit Website
        </a>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex flex-wrap gap-1">
            {splitCounties(center.county).map(c => (
              <Badge key={c} variant="secondary" className="font-normal text-[10px] py-0 px-1.5">{c}</Badge>
            ))}
          </div>
          <a
            href={`/centers/${center.slug}`}
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-0.5"
          >
            Details
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
