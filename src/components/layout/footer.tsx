import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <Link href="/" className="font-serif text-2xl font-bold text-primary mb-4 block" data-testid="link-footer-logo">
              Divine Vastu
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Authentic Vastu and spiritual products to bring harmony, peace, and prosperity into your life.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2 flex flex-col">
              <Link href="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-products">Catalog</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-contact">Contact Us</Link>
              <Link href="/admin" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-admin">Admin Portal</Link>
            </div>
          </div>
          <div>
            <h4 className="font-serif font-semibold text-foreground mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Tushar Sharma</p>
              <p>+91 95887 18772</p>
              <p>ts766277@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border text-center text-xs text-muted-foreground flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Divine Vastu. All rights reserved.</p>
          <p className="text-primary/80 italic">Prices may vary. Contact for latest rates.</p>
        </div>
      </div>
    </footer>
  );
}
