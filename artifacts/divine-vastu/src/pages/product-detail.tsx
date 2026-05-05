import { PageTransition } from "@/components/layout/page-transition";
import { useGetProduct, getGetProductQueryKey, useGetRelatedProducts, getGetRelatedProductsQueryKey } from "@workspace/api-client-react";
import { ProductImage } from "@/components/product/product-image";
import { ProductCard } from "@/components/product/product-card";
import { useParams } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, ShieldCheck, Truck, RotateCcw } from "lucide-react";

export default function ProductDetail() {
  const params = useParams();
  const id = parseInt(params.id || "0");

  const { data: product, isLoading, error } = useGetProduct(id, {
    query: {
      enabled: !!id,
      queryKey: getGetProductQueryKey(id),
      staleTime: 1000 * 60 * 5,
    }
  });

  const { data: relatedProducts, isLoading: isLoadingRelated } = useGetRelatedProducts(id, { limit: 4 }, {
    query: {
      enabled: !!id,
      queryKey: getGetRelatedProductsQueryKey(id, { limit: 4 }),
      staleTime: 1000 * 60 * 5,
    }
  });

  if (error) {
    return (
      <PageTransition className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-serif font-bold text-destructive mb-2">Product Not Found</h2>
        <p className="text-muted-foreground">The product you're looking for doesn't exist or has been removed.</p>
      </PageTransition>
    );
  }

  const whatsappMsg = product ? `Hello Divine Vastu, I am interested in ordering: ${product.name} (ID: ${product.id}). Please share latest price and availability.` : "";
  const whatsappUrl = `https://wa.me/919588718772?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {/* Left: Image */}
          <div>
            {isLoading ? (
              <Skeleton className="w-full aspect-square rounded-lg" />
            ) : product ? (
              <div className="relative rounded-lg overflow-hidden border border-border bg-card">
                {!product.inStock && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge variant="destructive" className="bg-destructive hover:bg-destructive text-sm py-1 px-3">Out of Stock</Badge>
                  </div>
                )}
                <ProductImage 
                  src={product.imageUrl} 
                  alt={product.name} 
                  category={product.category}
                  className="w-full aspect-square"
                />
              </div>
            ) : null}
          </div>

          {/* Right: Details */}
          <div className="flex flex-col">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-32 w-full mt-8" />
                <Skeleton className="h-14 w-full mt-8" />
              </div>
            ) : product ? (
              <>
                <div className="mb-2 text-primary font-medium tracking-wider uppercase text-sm">
                  {product.category}
                </div>
                <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
                  {product.name}
                </h1>
                <div className="text-2xl md:text-3xl font-sans font-semibold text-foreground mb-8">
                  {formatCurrency(product.price)}
                </div>

                <div className="prose prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none mb-10">
                  <p>{product.description || "An authentic spiritual product from Divine Vastu. Contact us for more details about its properties and usage."}</p>
                </div>

                <div className="mt-auto">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-medium py-4 px-8 rounded-md transition-colors text-lg w-full mb-8 shadow-sm"
                    data-testid="button-whatsapp-main"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Order via WhatsApp
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-border pt-8 mt-8">
                    <div className="flex flex-col items-center text-center gap-2 text-muted-foreground">
                      <ShieldCheck className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">Authentic & Blessed</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2 text-muted-foreground">
                      <Truck className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">Secure Shipping</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2 text-muted-foreground">
                      <RotateCcw className="w-6 h-6 text-primary" />
                      <span className="text-sm font-medium">Quality Assured</span>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="bg-card border-t border-border py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-12 text-center">You May Also Like</h2>
          
          {isLoadingRelated ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col gap-4">
                  <Skeleton className="w-full aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-6 w-full" />
                </div>
              ))}
            </div>
          ) : relatedProducts && relatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No related products found.</p>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
