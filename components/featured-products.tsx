import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"

const featuredProducts = [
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
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Featured Products</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular spices and masalas, carefully selected for their exceptional quality and authentic
            flavors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/products">
            <Button size="lg">View All Products</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
