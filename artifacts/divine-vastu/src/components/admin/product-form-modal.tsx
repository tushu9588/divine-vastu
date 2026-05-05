import { useState, useEffect } from "react";
import { useCreateProduct, useUpdateProduct } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const CATEGORIES = ["Pyramid", "Plate", "Hilix", "Lingam", "Crystal", "Voltex", "Swastik", "Ratan Set", "Marma", "Others"];

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: any;
}

export function ProductFormModal({ isOpen, onClose, product }: ProductFormModalProps) {
  const isEditing = !!product;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: "",
    category: CATEGORIES[0],
    price: "",
    description: "",
    imageUrl: "",
    inStock: true
  });

  useEffect(() => {
    if (product && isOpen) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        description: product.description || "",
        imageUrl: product.imageUrl || "",
        inStock: product.inStock
      });
    } else if (!product && isOpen) {
      setFormData({
        name: "",
        category: CATEGORIES[0],
        price: "",
        description: "",
        imageUrl: "",
        inStock: true
      });
    }
  }, [product, isOpen]);

  const createMutation = useCreateProduct({
    mutation: {
      onSuccess: () => {
        toast({ title: "Product created successfully" });
        queryClient.invalidateQueries({ queryKey: ["/api/products"] });
        onClose();
      },
      onError: () => {
        toast({ title: "Failed to create product", variant: "destructive" });
      }
    }
  });

  const updateMutation = useUpdateProduct({
    mutation: {
      onSuccess: () => {
        toast({ title: "Product updated successfully" });
        queryClient.invalidateQueries({ queryKey: ["/api/products"] });
        if (product) {
          queryClient.invalidateQueries({ queryKey: [`/api/products/${product.id}`] });
        }
        onClose();
      },
      onError: () => {
        toast({ title: "Failed to update product", variant: "destructive" });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      description: formData.description || null,
      imageUrl: formData.imageUrl || null,
      inStock: formData.inStock
    };

    if (isEditing) {
      updateMutation.mutate({ id: product.id, data: payload });
    } else {
      createMutation.mutate({ data: payload });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label htmlFor="name">Product Name</Label>
              <Input 
                id="name" 
                required 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                data-testid="input-product-name"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select 
                value={formData.category} 
                onValueChange={(val) => setFormData({...formData, category: val})}
              >
                <SelectTrigger id="category" data-testid="select-product-category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="price">Price (₹)</Label>
              <Input 
                id="price" 
                type="number" 
                min="0"
                step="0.01"
                required 
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})} 
                data-testid="input-product-price"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageUrl">Image URL (Optional)</Label>
            <Input 
              id="imageUrl" 
              type="url"
              value={formData.imageUrl} 
              onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} 
              placeholder="https://..."
              data-testid="input-product-image"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea 
              id="description" 
              rows={3}
              value={formData.description} 
              onChange={(e) => setFormData({...formData, description: e.target.value})} 
              data-testid="input-product-description"
            />
          </div>

          <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-muted/30">
            <div className="space-y-0.5">
              <Label htmlFor="inStock" className="text-base">In Stock</Label>
              <p className="text-xs text-muted-foreground">Is this product available for purchase?</p>
            </div>
            <Switch 
              id="inStock" 
              checked={formData.inStock} 
              onCheckedChange={(checked) => setFormData({...formData, inStock: checked})} 
              data-testid="switch-product-stock"
            />
          </div>

          <div className="pt-4 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isPending} data-testid="button-save-product">
              {isPending ? "Saving..." : "Save Product"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
