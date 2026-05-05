import { useState } from "react";
import { useBulkUpdateProducts } from "@workspace/api-client-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

interface BulkUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BulkUpdateModal({ isOpen, onClose }: BulkUpdateModalProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const bulkUpdate = useBulkUpdateProducts({
    mutation: {
      onSuccess: (data) => {
        toast({ title: `Successfully updated ${data.updatedCount} products` });
        queryClient.invalidateQueries({ queryKey: ["/api/products"] });
        setInput("");
        onClose();
      },
      onError: () => {
        toast({ title: "Bulk update failed", variant: "destructive" });
      }
    }
  });

  const handleSubmit = () => {
    setError("");
    try {
      const lines = input.trim().split("\n");
      const updates = lines.map(line => {
        const [idStr, priceStr] = line.split(":");
        if (!idStr || !priceStr) throw new Error("Invalid format. Use ID:PRICE");
        
        const id = parseInt(idStr.trim());
        const price = parseFloat(priceStr.trim());
        
        if (isNaN(id) || isNaN(price)) throw new Error("ID and Price must be valid numbers");
        
        return { id, price };
      });

      if (updates.length === 0) {
        setError("Please provide at least one product update");
        return;
      }

      bulkUpdate.mutate({ data: { updates } });
    } catch (e: any) {
      setError(e.message || "Invalid input format");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Bulk Update Prices</DialogTitle>
          <DialogDescription>
            Enter product IDs and their new prices, one per line.
            Format: <code className="bg-muted px-1 py-0.5 rounded">ID:PRICE</code>
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 pt-4">
          <Textarea 
            placeholder="1:1500&#10;2:2000&#10;3:450" 
            rows={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="font-mono text-sm"
            data-testid="input-bulk-update"
          />
          
          {error && <p className="text-sm text-destructive font-medium">{error}</p>}

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button 
              onClick={handleSubmit} 
              disabled={bulkUpdate.isPending || !input.trim()}
              data-testid="button-submit-bulk-update"
            >
              {bulkUpdate.isPending ? "Updating..." : "Update Prices"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
