import { useState } from "react";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { ProductTable } from "./product-table";
import { ProductFormModal } from "./product-form-modal";
import { BulkUpdateModal } from "./bulk-update-modal";
import { useGetProductStats } from "@workspace/api-client-react";
import { PlusCircle, Receipt, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminDashboard() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const { data: stats, isLoading } = useGetProductStats();

  const openAddForm = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const openEditForm = (product: any) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  return (
    <PageTransition className="flex flex-col min-h-screen bg-background">
      <div className="bg-card border-b border-border py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage your catalog, inventory, and pricing.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsBulkOpen(true)} data-testid="button-open-bulk">
              <Receipt className="w-4 h-4 mr-2" />
              Bulk Update Prices
            </Button>
            <Button onClick={openAddForm} data-testid="button-add-product">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Products</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {isLoading ? <Skeleton className="h-8 w-16" /> : stats?.total || 0}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">In Stock</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {isLoading ? <Skeleton className="h-8 w-16" /> : stats?.inStock || 0}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Out of Stock</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {isLoading ? <Skeleton className="h-8 w-16" /> : stats?.outOfStock || 0}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Table */}
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
          <ProductTable onEdit={openEditForm} />
        </div>
      </div>

      <ProductFormModal 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        product={editingProduct} 
      />
      
      <BulkUpdateModal 
        isOpen={isBulkOpen} 
        onClose={() => setIsBulkOpen(false)} 
      />
    </PageTransition>
  );
}
