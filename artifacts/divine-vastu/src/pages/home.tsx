import { Link } from "wouter";
import { PageTransition } from "@/components/layout/page-transition";
import { useGetFeaturedProducts, getGetFeaturedProductsQueryKey } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product/product-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading } = useGetFeaturedProducts({ limit: 8 }, {
    query: {
      queryKey: getGetFeaturedProductsQueryKey({ limit: 8 }),
      staleTime: 1000 * 60 * 5,
    }
  });

  const categories = [
    "Pyramid", "Lingam", "Crystal", "Yantra"
  ];

  return (
    <PageTransition className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center bg-card overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10" />
          <div className="absolute inset-0 gold-gradient opacity-10" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary mb-6 drop-shadow-sm leading-tight">
            Sacred Energy for Your Space
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
            Discover authentic Vastu and spiritual products crafted to bring harmony, peace, and prosperity into your life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/products" 
              className="inline-flex items-center justify-center bg-primary hover:bg-accent text-primary-foreground font-medium py-3 px-8 rounded-md transition-colors text-lg"
              data-testid="button-hero-shop"
            >
              Explore Collection
            </Link>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center bg-card hover:bg-muted text-primary border border-primary/20 font-medium py-3 px-8 rounded-md transition-colors text-lg"
              data-testid="button-hero-contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Featured Selection</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Handpicked spiritual tools for your sacred space</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <Skeleton className="w-full aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-5 w-1/3" />
                </div>
              ))}
            </div>
          ) : products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No featured products available at the moment.</p>
            </div>
          )}

          <div className="mt-16 text-center">
            <Link 
              href="/products" 
              className="inline-flex items-center justify-center text-primary font-medium hover:text-accent transition-colors border-b-2 border-primary hover:border-accent pb-1"
              data-testid="link-view-all"
            >
              View Entire Catalog &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section className="py-24 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Sacred Categories</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Explore our curated collections</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link 
                key={category} 
                href={`/products?category=${encodeURIComponent(category)}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-background"
                data-testid={`link-category-${category.toLowerCase()}`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                <div className="absolute inset-0 image-placeholder group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-x-0 bottom-0 z-20 p-6">
                  <h3 className="text-2xl font-serif font-semibold text-white mb-2">{category}</h3>
                  <span className="text-white/80 text-sm group-hover:text-white transition-colors">Explore &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story CTA */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">Authentic & Blessed</h2>
          <p className="text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed">
            Every product at Divine Vastu is sourced with intention and reverence. We believe in the power of ancient science to transform modern spaces. Whether you seek balance, prosperity, or peace, our authentic Vastu tools are here to guide your journey.
          </p>
          <p className="font-serif italic text-primary/80 mb-8 text-xl">~ Tushar Sharma, Founder</p>
          <Link 
            href="/contact" 
            className="inline-flex items-center justify-center bg-primary hover:bg-accent text-primary-foreground font-medium py-3 px-8 rounded-md transition-colors text-lg"
            data-testid="button-story-contact"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
