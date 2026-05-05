import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, MessageCircle, ShoppingBag, X } from "lucide-react";
import { products } from "@/data/products";
import { buildEnquiryMessage, buildWhatsappUrl, COURIER_NOTE } from "@/lib/enquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  phone: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  phone: "",
  message: "",
};

export function FloatingEnquiryForm() {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [formState, setFormState] = useState<FormState>(initialFormState);

  const selectableProducts = useMemo(
    () => products.filter((product) => product.inStock),
    [],
  );

  const selectedItems = useMemo(
    () =>
      selectableProducts
        .filter((product) => selectedIds.includes(product.id))
        .map((product) => product.name),
    [selectableProducts, selectedIds],
  );

  const toggleProduct = (id: number) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id],
    );
  };

  const updateField =
    (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((current) => ({
        ...current,
        [field]: event.target.value,
      }));
    };

  const submitEnquiry = (event: FormEvent) => {
    event.preventDefault();

    if (selectedItems.length === 0) {
      toast({
        title: "Select at least one item",
        description: "Choose the products or services you want to enquire about.",
        variant: "destructive",
      });
      return;
    }

    const message = buildEnquiryMessage({
      selectedItems,
      name: formState.name,
      phone: formState.phone,
      message: formState.message,
    });

    window.open(buildWhatsappUrl(message), "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 pointer-events-none sm:inset-x-auto sm:right-5 sm:bottom-5">
      {isOpen && (
        <div
          className="pointer-events-auto max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-t-lg border border-border bg-background shadow-2xl sm:w-[420px] sm:rounded-lg"
          data-testid="floating-enquiry-panel"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-4 py-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-xl font-semibold text-foreground">
                Enquire Now
              </h2>
            </div>
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              onClick={() => setIsOpen(false)}
              aria-label="Close enquiry form"
              data-testid="button-close-enquiry"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={submitEnquiry} className="space-y-5 p-4">
            <div className="rounded-md border border-primary/20 bg-primary/10 p-3 text-sm font-medium text-foreground">
              {COURIER_NOTE}
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-foreground">
                Select items or services
              </label>
              <div className="grid max-h-56 gap-2 overflow-y-auto pr-1">
                {selectableProducts.map((product) => {
                  const isSelected = selectedIds.includes(product.id);

                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => toggleProduct(product.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-md border p-3 text-left transition-colors",
                        isSelected
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:border-primary/40",
                      )}
                      data-testid={`button-select-item-${product.id}`}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border",
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-background",
                        )}
                        aria-hidden="true"
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-foreground">
                          {product.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {product.category}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3">
              <div className="space-y-2">
                <label htmlFor="enquiry-name" className="text-sm font-medium">
                  Name
                </label>
                <Input
                  id="enquiry-name"
                  value={formState.name}
                  onChange={updateField("name")}
                  required
                  placeholder="Your name"
                  data-testid="input-enquiry-name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="enquiry-phone" className="text-sm font-medium">
                  Phone Number
                </label>
                <Input
                  id="enquiry-phone"
                  value={formState.phone}
                  onChange={updateField("phone")}
                  required
                  type="tel"
                  inputMode="tel"
                  placeholder="+91..."
                  data-testid="input-enquiry-phone"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="enquiry-message" className="text-sm font-medium">
                  Optional Message
                </label>
                <Textarea
                  id="enquiry-message"
                  value={formState.message}
                  onChange={updateField("message")}
                  rows={3}
                  placeholder="Any quantity, address, or guidance request"
                  data-testid="input-enquiry-message"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full gap-2 py-6 text-base"
              data-testid="button-submit-enquiry"
            >
              <MessageCircle className="h-5 w-5" />
              Send via WhatsApp
            </Button>
          </form>
        </div>
      )}

      <div className="pointer-events-auto flex justify-end p-3 sm:p-0">
        <Button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="min-h-12 w-full gap-2 rounded-md px-5 text-base shadow-xl sm:w-auto"
          data-testid="button-open-enquiry"
        >
          <MessageCircle className="h-5 w-5" />
          Enquire / Order
        </Button>
      </div>
    </div>
  );
}
