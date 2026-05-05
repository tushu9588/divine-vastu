import { useParams } from "wouter";
import { MessageCircle, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { ProductImage } from "@/components/product/product-image";
import { ProductCard } from "@/components/product/product-card";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { buildEnquiryMessage, buildWhatsappUrl, COURIER_NOTE } from "@/lib/enquiry";
import { getProductById, getRelatedProducts, products } from "@/data/products";

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id || "0");
  const product = getProductById(id);
  const relatedProducts = product
    ? getRelatedProducts(product, 4)
    : products.filter((item) => item.inStock).slice(0, 4);

  if (!product) {
    return (
      <PageTransition className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <h2 className="text-2xl font-serif font-bold text-destructive mb-2">
          Product Not Found
        </h2>
        <p className="text-muted-foreground">
          The product you are looking for does not exist or has been removed.
        </p>
      </PageTransition>
    );
  }

  const whatsappUrl = buildWhatsappUrl(
    buildEnquiryMessage({
      selectedItems: [product.name],
      name: "",
      phone: "",
    }),
  );

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-24">
          <div>
            <div className="relative rounded-lg overflow-hidden border border-border bg-card">
              {!product.inStock && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge
                    variant="destructive"
                    className="bg-destructive hover:bg-destructive text-sm py-1 px-3"
                  >
                    Out of Stock
                  </Badge>
                </div>
              )}
              <ProductImage
                src={product.imageUrl}
                alt={product.name}
                category={product.category}
                className="w-full aspect-square"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-2 text-primary font-medium tracking-wider uppercase text-sm">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="text-2xl md:text-3xl font-sans font-semibold text-foreground mb-8">
              {formatCurrency(product.price)}
            </div>

            <div className="prose prose-p:text-muted-foreground prose-p:leading-relaxed max-w-none mb-6">
              <p>{product.description}</p>
            </div>

            <div className="rounded-md border border-primary/20 bg-primary/10 p-4 text-sm font-medium text-foreground mb-8">
              {COURIER_NOTE}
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
          </div>
        </div>
      </div>

      <div className="bg-card border-t border-border py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-serif font-bold text-foreground mb-12 text-center">
            You May Also Like
          </h2>

          {relatedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((item, index) => (
                <ProductCard key={item.id} product={item} index={index} />
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              No related products found.
            </p>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
