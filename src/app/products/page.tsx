"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

function ProductListingContent() {
  const searchParams = useSearchParams();
  const categoryFilter = searchParams.get("category");
  const badgeFilter = searchParams.get("badge");

  const filteredProducts = products.filter((product) => {
    if (categoryFilter && product.category !== categoryFilter) return false;
    if (badgeFilter && product.badge !== badgeFilter) return false;
    return true;
  });

  const activeCategory = categories.find((c) => c.slug === categoryFilter);
  const pageTitle = activeCategory
    ? activeCategory.name
    : badgeFilter
    ? `${badgeFilter} Items`
    : "All Products";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-dark mb-6">
        <span className="hover:text-navy cursor-pointer">Home</span>
        <span className="mx-2">/</span>
        <span className="text-foreground font-medium">{pageTitle}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 shrink-0">
          <div className="sticky top-32">
            <h2 className="font-bold text-lg mb-4">Filters</h2>

            {/* Category filter */}
            <div className="mb-6">
              <h3 className="font-medium text-sm mb-3 uppercase tracking-wide text-gray-dark">
                Category
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/products"
                    className={`text-sm hover:text-navy ${
                      !categoryFilter ? "font-bold text-navy" : "text-foreground"
                    }`}
                  >
                    All Products
                  </a>
                </li>
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <a
                      href={`/products?category=${cat.slug}`}
                      className={`text-sm hover:text-navy ${
                        categoryFilter === cat.slug
                          ? "font-bold text-navy"
                          : "text-foreground"
                      }`}
                    >
                      {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price filter */}
            <div className="mb-6">
              <h3 className="font-medium text-sm mb-3 uppercase tracking-wide text-gray-dark">
                Price Range
              </h3>
              <ul className="space-y-2 text-sm">
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> Under £25</label></li>
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> £25 - £50</label></li>
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> £50 - £100</label></li>
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> Over £100</label></li>
              </ul>
            </div>

            {/* Rating filter */}
            <div className="mb-6">
              <h3 className="font-medium text-sm mb-3 uppercase tracking-wide text-gray-dark">
                Rating
              </h3>
              <ul className="space-y-2 text-sm">
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> 4★ & above</label></li>
                <li><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="accent-navy" /> 3★ & above</label></li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">{pageTitle}</h1>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-dark">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
              </span>
              <select className="border border-gray-medium rounded-md px-3 py-2 text-sm focus:outline-none focus:border-navy">
                <option>Sort: Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Rating</option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-dark text-lg">No products found.</p>
              <a href="/products" className="text-navy font-medium hover:underline mt-2 inline-block">
                View all products
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>}>
      <ProductListingContent />
    </Suspense>
  );
}
