"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"

const products = [
  {
    id: 1,
    name: "Chilli Powder",
    price: 450,
    originalPrice: 500,
    image: "/red-chilli-powder-jar.png",
    category: "Powder Spices",
    rating: 4.8,
    reviews: 124,
    description: "Premium quality red chilli powder with perfect heat and flavor",
    inStock: true,
    weight: "250g",
  },
  {
    id: 2,
    name: "Masala Powder",
    price: 380,
    originalPrice: 420,
    image: "/curry-masala-powder.png",
    category: "Powder Spices",
    rating: 4.9,
    reviews: 89,
    description: "Traditional Sri Lankan curry masala blend with authentic spices",
    inStock: true,
    weight: "200g",
  },
  {
    id: 3,
    name: "Turmeric Powder",
    price: 320,
    originalPrice: 350,
    image: "/turmeric-powder-jar.png",
    category: "Powder Spices",
    rating: 4.7,
    reviews: 156,
    description: "Pure Ceylon turmeric powder with high curcumin content",
    inStock: true,
    weight: "300g",
  },
  {
    id: 4,
    name: "Biryani Powder",
    price: 520,
    originalPrice: 580,
    image: "/biryani-spice-mix.png",
    category: "Specialty Blends",
    rating: 4.9,
    reviews: 67,
    description: "Aromatic biryani masala blend for perfect rice dishes",
    inStock: true,
    weight: "150g",
  },
  {
    id: 5,
    name: "BBQ Powder",
    price: 480,
    originalPrice: 520,
    image: "/placeholder-28vua.png",
    category: "Specialty Blends",
    rating: 4.6,
    reviews: 43,
    description: "Smoky BBQ seasoning blend perfect for grilling",
    inStock: true,
    weight: "180g",
  },
  {
    id: 6,
    name: "Mix Spices Powder",
    price: 420,
    originalPrice: 460,
    image: "/placeholder-ksmzs.png",
    category: "Specialty Blends",
    rating: 4.8,
    reviews: 92,
    description: "Versatile spice blend for all your cooking needs",
    inStock: true,
    weight: "220g",
  },
  {
    id: 7,
    name: "Dry Ginger Powder",
    price: 380,
    originalPrice: 420,
    image: "/placeholder-18s1t.png",
    category: "Powder Spices",
    rating: 4.7,
    reviews: 78,
    description: "Pure dry ginger powder with intense flavor and aroma",
    inStock: true,
    weight: "200g",
  },
  {
    id: 8,
    name: "Mustard Powder",
    price: 290,
    originalPrice: 320,
    image: "/yellow-mustard-powder-jar.png",
    category: "Powder Spices",
    rating: 4.5,
    reviews: 56,
    description: "Freshly ground mustard powder with pungent flavor",
    inStock: true,
    weight: "150g",
  },
  {
    id: 9,
    name: "Fenugreek Powder",
    price: 350,
    originalPrice: 380,
    image: "/placeholder-9wqr7.png",
    category: "Powder Spices",
    rating: 4.6,
    reviews: 34,
    description: "Ground fenugreek seeds with distinctive bitter-sweet taste",
    inStock: false,
    weight: "180g",
  },
]

export function ProductGrid() {
  const [filteredProducts] = useState(products)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
        <select className="px-4 py-2 border border-border rounded-md bg-background text-foreground">
          <option>Sort by: Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Customer Rating</option>
          <option>Newest First</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
