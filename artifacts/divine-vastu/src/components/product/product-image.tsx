import { cn } from "@/lib/utils";

export function ProductImage({ 
  src, 
  alt, 
  className,
  category = "Vastu Product"
}: { 
  src?: string | null; 
  alt: string; 
  className?: string;
  category?: string;
}) {
  if (src) {
    return (
      <div className={cn("overflow-hidden bg-muted", className)}>
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={cn("image-placeholder flex flex-col gap-2 p-4 text-center", className)}>
      <span className="text-xl tracking-wider uppercase text-white/90">{category}</span>
      <span className="text-sm font-sans font-normal text-white/70">{alt}</span>
    </div>
  );
}
