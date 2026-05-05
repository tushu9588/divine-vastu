import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "We have received your inquiry and will get back to you shortly.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="bg-card border-b border-border py-16 md:py-24 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary mb-6">Get in Touch</h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            Have questions about a specific Vastu product or need guidance? We are here to help you find the right spiritual tools for your space.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start max-w-6xl mx-auto">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Divine Vastu is dedicated to providing authentic spiritual products. Reach out to founder Tushar Sharma directly for personal assistance and bulk orders.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">Phone / WhatsApp</h3>
                  <p className="text-muted-foreground mb-1">+91 95887 18772</p>
                  <p className="text-sm text-primary">Tushar Sharma</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">Email</h3>
                  <p className="text-muted-foreground">ts766277@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full text-primary mt-1">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-1">Business Hours</h3>
                  <p className="text-muted-foreground">Monday - Saturday</p>
                  <p className="text-muted-foreground">10:00 AM - 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card p-8 md:p-10 rounded-xl border border-border shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</label>
                <Input id="name" required placeholder="John Doe" className="bg-background" data-testid="input-contact-name" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</label>
                <Input id="email" type="email" required placeholder="john@example.com" className="bg-background" data-testid="input-contact-email" />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                <Input id="phone" type="tel" placeholder="+91..." className="bg-background" data-testid="input-contact-phone" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                <Textarea 
                  id="message" 
                  required 
                  placeholder="How can we help you?" 
                  rows={5} 
                  className="bg-background resize-none"
                  data-testid="input-contact-message"
                />
              </div>
              
              <Button type="submit" className="w-full text-lg py-6" data-testid="button-submit-contact">
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
