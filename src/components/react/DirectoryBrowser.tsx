import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import CenterCard from "./CenterCard";

import { splitCounties } from "../../lib/utils";

interface Center {
  id: string;
  slug: string;
  name: string;
  description: string;
  address: { city: string; county: string };
  classes: { price: number }[];
  website: string;
  image: string;
}

interface DirectoryBrowserProps {
  centers: Center[];
}

export default function DirectoryBrowser({ centers }: DirectoryBrowserProps) {
  const [query, setQuery] = useState("");
  const [county, setCounty] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const counties = useMemo(() => {
    const list = centers.flatMap(c => splitCounties(c.address.county));
    return [...new Set(list)].sort();
  }, [centers]);

  const filtered = useMemo(() => {
    return centers.filter((center) => {
      const q = query.toLowerCase().trim();
      const matchesQuery =
        !q ||
        center.name.toLowerCase().includes(q) ||
        center.address.city.toLowerCase().includes(q) ||
        center.address.county.toLowerCase().includes(q) ||
        center.description.toLowerCase().includes(q);
      const matchesCounty = !county || splitCounties(center.address.county).includes(county);
      const minPrice = center.classes.length > 0 ? Math.min(...center.classes.map((c) => c.price)) : 0;
      const matchesPrice = !maxPrice || minPrice <= parseInt(maxPrice);
      return matchesQuery && matchesCounty && matchesPrice;
    });
  }, [centers, query, county, maxPrice]);

  const hasFilters = query || county || maxPrice;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <aside className="w-full lg:w-64 shrink-0">
        <div className="sticky top-20 space-y-4 bg-card rounded-xl border border-border p-5 shadow-sm">
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Name, city, county..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">County</label>
            <select
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">All Counties</option>
              {counties.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block">Max Price</label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Any Price</option>
              <option value="50">$50 or less</option>
              <option value="75">$75 or less</option>
              <option value="100">$100 or less</option>
              <option value="150">$150 or less</option>
            </select>
          </div>
          {hasFilters && (
            <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={() => { setQuery(""); setCounty(""); setMaxPrice(""); }}>
              <X className="w-3.5 h-3.5 mr-1.5" />
              Reset filters
            </Button>
          )}
        </div>
      </aside>

      <div className="flex-1">
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-muted-foreground">
            {filtered.length === centers.length
              ? `${centers.length} centers`
              : `${filtered.length} of ${centers.length} centers`}
          </p>
        </div>
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-muted flex items-center justify-center">
              <SlidersHorizontal className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1">No centers found</h3>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((center) => (
              <CenterCard key={center.id} center={center} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
