import { Link } from "wouter";
import { Product } from "@workspace/api-client-react";
import { ProductImage } from "./product-image";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export function ProductCard({ product, index = 0 }: { product: Product, index?: number }) {
  const whatsappMsg = `Hello Divine Vastu, I am interested in ordering: ${product.name} (ID: ${product.id}). Please share latest price and availability.`;
  const whatsappUrl = `https://wa.me/919588718772?text=${encodeURIComponent(whatsappMsg)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative flex flex-col bg-card hover:shadow-xl transition-shadow duration-300 rounded-lg overflow-hidden border border-border"
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/product/${product.id}`} className="block aspect-square overflow-hidden relative">
        {!product.inStock && (
          <div className="absolute top-2 right-2 z-10">
            <Badge variant="destructive" className="bg-destructive/90 hover:bg-destructive uppercase tracking-widest text-[10px]">Out of Stock</Badge>
          </div>
        )}
        <ProductImage 
          src={product.imageUrl} 
          alt={product.name} 
          category={product.category}
          className="w-full h-full"
        />
      </Link>
      <div className="p-5 flex flex-col flex-grow">
        <div className="text-xs text-primary font-medium tracking-wider uppercase mb-2">
          {product.category}
        </div>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground mb-2 line-clamp-2 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="font-sans font-semibold text-lg text-foreground">
            {formatCurrency(product.price)}
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-sm font-medium text-primary hover:text-accent transition-colors underline underline-offset-4 decoration-primary/30 hover:decoration-accent"
            data-testid={`button-whatsapp-${product.id}`}
          >
            Order
          </a>
        </div>
      </div>
    </motion.div>
  );
}
