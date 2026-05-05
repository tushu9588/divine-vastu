import { Router, type IRouter } from "express";
import { eq, ilike, and, desc, asc, sql } from "drizzle-orm";
import { db, productsTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  CreateProductBody,
  GetProductParams,
  UpdateProductParams,
  UpdateProductBody,
  DeleteProductParams,
  UpdateProductPriceParams,
  UpdateProductPriceBody,
  BulkUpdateProductsBody,
  GetFeaturedProductsQueryParams,
  GetRelatedProductsParams,
  GetRelatedProductsQueryParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products/stats", async (req, res): Promise<void> => {
  const allProducts = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.deleted, false));

  const total = allProducts.length;
  const inStock = allProducts.filter((p) => p.inStock).length;
  const outOfStock = total - inStock;

  const categoryMap = new Map<string, { count: number; inStockCount: number }>();
  for (const p of allProducts) {
    const existing = categoryMap.get(p.category) ?? { count: 0, inStockCount: 0 };
    existing.count += 1;
    if (p.inStock) existing.inStockCount += 1;
    categoryMap.set(p.category, existing);
  }

  const categories = Array.from(categoryMap.entries()).map(([category, stats]) => ({
    category,
    count: stats.count,
    inStockCount: stats.inStockCount,
  }));

  res.json({ total, inStock, outOfStock, categories });
});

router.get("/products/featured", async (req, res): Promise<void> => {
  const parsed = GetFeaturedProductsQueryParams.safeParse(req.query);
  const limit = parsed.success ? (parsed.data.limit ?? 8) : 8;

  const products = await db
    .select()
    .from(productsTable)
    .where(and(eq(productsTable.deleted, false), eq(productsTable.inStock, true)))
    .orderBy(desc(productsTable.createdAt))
    .limit(limit);

  res.json(products.map(serializeProduct));
});

router.post("/products/bulk-update", async (req, res): Promise<void> => {
  const parsed = BulkUpdateProductsBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  let updatedCount = 0;
  for (const update of parsed.data.updates) {
    const result = await db
      .update(productsTable)
      .set({ price: String(update.price), updatedAt: new Date() })
      .where(and(eq(productsTable.id, update.id), eq(productsTable.deleted, false)));
    if (result.rowCount && result.rowCount > 0) updatedCount++;
  }

  res.json({ updatedCount });
});

router.get("/products", async (req, res): Promise<void> => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { page, limit, search, category, sort, inStock } = parsed.data;

  const conditions = [eq(productsTable.deleted, false)];

  if (search) {
    conditions.push(ilike(productsTable.name, `%${search}%`));
  }
  if (category) {
    conditions.push(eq(productsTable.category, category));
  }
  if (inStock !== null && inStock !== undefined) {
    conditions.push(eq(productsTable.inStock, inStock));
  }

  const whereClause = and(...conditions);

  const totalResult = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productsTable)
    .where(whereClause);
  const total = totalResult[0]?.count ?? 0;

  let orderBy;
  switch (sort) {
    case "price_asc":
      orderBy = asc(sql`price::numeric`);
      break;
    case "price_desc":
      orderBy = desc(sql`price::numeric`);
      break;
    case "name_asc":
      orderBy = asc(productsTable.name);
      break;
    case "name_desc":
      orderBy = desc(productsTable.name);
      break;
    default:
      orderBy = desc(productsTable.createdAt);
  }

  const offset = ((page ?? 1) - 1) * (limit ?? 20);

  const products = await db
    .select()
    .from(productsTable)
    .where(whereClause)
    .orderBy(orderBy)
    .limit(limit ?? 20)
    .offset(offset);

  res.json({
    products: products.map(serializeProduct),
    total,
    page: page ?? 1,
    limit: limit ?? 20,
    totalPages: Math.ceil(total / (limit ?? 20)),
  });
});

router.post("/products", async (req, res): Promise<void> => {
  const parsed = CreateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [product] = await db
    .insert(productsTable)
    .values({
      name: parsed.data.name,
      category: parsed.data.category,
      price: String(parsed.data.price),
      description: parsed.data.description ?? null,
      imageUrl: parsed.data.imageUrl ?? null,
      inStock: parsed.data.inStock ?? true,
    })
    .returning();

  res.status(201).json(serializeProduct(product));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db
    .select()
    .from(productsTable)
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.deleted, false)));

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(serializeProduct(product));
});

router.put("/products/:id", async (req, res): Promise<void> => {
  const params = UpdateProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProductBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const updateData: Record<string, unknown> = { updatedAt: new Date() };
  if (parsed.data.name !== undefined) updateData.name = parsed.data.name;
  if (parsed.data.category !== undefined) updateData.category = parsed.data.category;
  if (parsed.data.price !== undefined) updateData.price = String(parsed.data.price);
  if (parsed.data.description !== undefined) updateData.description = parsed.data.description;
  if (parsed.data.imageUrl !== undefined) updateData.imageUrl = parsed.data.imageUrl;
  if (parsed.data.inStock !== undefined) updateData.inStock = parsed.data.inStock;

  const [product] = await db
    .update(productsTable)
    .set(updateData)
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.deleted, false)))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(serializeProduct(product));
});

router.delete("/products/:id", async (req, res): Promise<void> => {
  const params = DeleteProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [product] = await db
    .update(productsTable)
    .set({ deleted: true, updatedAt: new Date() })
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.deleted, false)))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.sendStatus(204);
});

router.patch("/products/:id/price", async (req, res): Promise<void> => {
  const params = UpdateProductPriceParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const parsed = UpdateProductPriceBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [product] = await db
    .update(productsTable)
    .set({ price: String(parsed.data.price), updatedAt: new Date() })
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.deleted, false)))
    .returning();

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(serializeProduct(product));
});

router.get("/products/:id/related", async (req, res): Promise<void> => {
  const params = GetRelatedProductsParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const queryParsed = GetRelatedProductsQueryParams.safeParse(req.query);
  const limit = queryParsed.success ? (queryParsed.data.limit ?? 4) : 4;

  const source = await db
    .select()
    .from(productsTable)
    .where(and(eq(productsTable.id, params.data.id), eq(productsTable.deleted, false)));

  if (!source[0]) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const related = await db
    .select()
    .from(productsTable)
    .where(
      and(
        eq(productsTable.category, source[0].category),
        eq(productsTable.deleted, false),
        sql`${productsTable.id} != ${params.data.id}`,
      ),
    )
    .orderBy(desc(productsTable.createdAt))
    .limit(limit);

  res.json(related.map(serializeProduct));
});

function serializeProduct(p: typeof productsTable.$inferSelect) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    price: parseFloat(p.price),
    description: p.description,
    imageUrl: p.imageUrl,
    inStock: p.inStock,
    deleted: p.deleted,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export default router;
