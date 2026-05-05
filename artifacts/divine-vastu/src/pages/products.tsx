import { PageTransition } from "@/components/layout/page-transition";
import { useListProducts, getListProductsQueryKey, ListProductsSort } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Search, SlidersHorizontal, PackageX } from "lucide-react";

const CATEGORIES = ["All", "Pyramid", "Plate", "Hilix", "Lingam", "Crystal", "Voltex", "Swastik", "Ratan Set", "Marma", "Others"];

export default function Products() {
  const [searchParams] = useState(() => new URLSearchParams(window.location.search));
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState<string>(searchParams.get("category") || "All");
  const [sort, setSort] = useState<ListProductsSort>(null);
  
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const queryParams = {
    page,
    limit: 20,
    search: debouncedSearch || undefined,
    category: category === "All" ? undefined : category,
    sort: sort ?? undefined
  };

  const { data, isLoading } = useListProducts(queryParams, {
    query: {
      queryKey: getListProductsQueryKey(queryParams),
      staleTime: 1000 * 60 * 5,
    }
  });

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="bg-card border-b border-border py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Our Collection</h1>
          <p className="text-muted-foreground text-lg max-w-2xl">Browse our complete range of authentic spiritual and Vastu products.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 bg-card p-4 rounded-lg border border-border">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="pl-10"
              data-testid="input-search-products"
            />
          </div>
          
          <div className="flex gap-4">
            <Select 
              value={category} 
              onValueChange={(val) => { setCategory(val); setPage(1); }}
            >
              <SelectTrigger className="w-[180px]" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(c => (
                  <SelectItem key={c} value={c} data-testid={`select-item-${c.toLowerCase()}`}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select 
              value={sort || "none"} 
              onValueChange={(val) => { setSort(val === "none" ? null : val as ListProductsSort); setPage(1); }}
            >
              <SelectTrigger className="w-[180px]" data-testid="select-sort">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  <SelectValue placeholder="Sort By" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Default Sort</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col gap-4">
                <Skeleton className="w-full aspect-square rounded-lg" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-5 w-1/3" />
              </div>
            ))}
          </div>
        ) : data && data.products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {data.products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
            
            {/* Pagination */}
            {data.totalPages > 1 && (
              <div className="mt-16 flex justify-center gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  data-testid="button-prev-page"
                >
                  Previous
                </Button>
                <div className="flex items-center px-4 text-sm font-medium">
                  Page {page} of {data.totalPages}
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
                  disabled={page === data.totalPages}
                  data-testid="button-next-page"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-24 bg-card rounded-lg border border-border">
            <PackageX className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-2xl font-serif font-medium text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your search or filter criteria.</p>
            <Button 
              variant="outline" 
              onClick={() => { setSearch(""); setCategory("All"); setSort(null); setPage(1); }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
