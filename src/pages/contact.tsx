import { useState, type FormEvent } from "react";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { products } from "@/data/products";
import { buildEnquiryMessage, buildWhatsappUrl, COURIER_NOTE } from "@/lib/enquiry";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const toggleItem = (item: string) => {
    setSelectedItems((current) =>
      current.includes(item)
        ? current.filter((selected) => selected !== item)
        : [...current, item],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const phone = String(formData.get("phone") || "");
    const message = String(formData.get("message") || "");

    if (selectedItems.length === 0) {
      toast({
        title: "Select at least one item",
        description: "Choose the products or services you want to enquire about.",
        variant: "destructive",
      });
      return;
    }

    const enquiryMessage = buildEnquiryMessage({
      selectedItems,
      name,
      phone,
      message,
    });

    window.open(buildWhatsappUrl(enquiryMessage), "_blank", "noopener,noreferrer");
  };

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="bg-card border-b border-border py-16 md:py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Select multiple items, share your details, and send a structured
            enquiry directly on WhatsApp.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-8">
                Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Divine Vastu is dedicated to providing authentic spiritual
                products. Reach out to founder Tushar Sharma directly for
                personal assistance and bulk orders.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-md text-primary mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">
                    Phone / WhatsApp
                  </h3>
                  <p className="text-muted-foreground mb-1">+91 95887 18772</p>
                  <p className="text-sm text-primary">Tushar Sharma</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-md text-primary mt-1">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">Email</h3>
                  <p className="text-muted-foreground">ts766277@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-md text-primary mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">
                    Business Hours
                  </h3>
                  <p className="text-muted-foreground">Monday - Saturday</p>
                  <p className="text-muted-foreground">10:00 AM - 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 md:p-8 rounded-lg border border-border shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">
              Multi-Item Enquiry
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-md border border-primary/20 bg-primary/10 p-3 text-sm font-medium text-foreground">
                {COURIER_NOTE}
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-foreground">
                  Select products or services
                </label>
                <div className="grid max-h-72 gap-2 overflow-y-auto pr-1">
                  {products
                    .filter((product) => product.inStock)
                    .map((product) => (
                      <label
                        key={product.id}
                        className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-background p-3 transition-colors hover:border-primary/40"
                      >
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(product.name)}
                          onChange={() => toggleItem(product.name)}
                          className="mt-1 h-4 w-4 accent-primary"
                          data-testid={`checkbox-contact-item-${product.id}`}
                        />
                        <span>
                          <span className="block text-sm font-medium text-foreground">
                            {product.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {product.category}
                          </span>
                        </span>
                      </label>
                    ))}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="bg-background"
                  data-testid="input-contact-name"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="tel"
                  placeholder="+91..."
                  className="bg-background"
                  data-testid="input-contact-phone"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">
                  Optional Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Quantity, city, address, or guidance request"
                  rows={4}
                  className="bg-background resize-none"
                  data-testid="input-contact-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full gap-2 text-lg py-6"
                data-testid="button-submit-contact"
              >
                <MessageCircle className="h-5 w-5" />
                Send Enquiry on WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
