import { ProductDetails } from "@/components/product-details"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { notFound } from "next/navigation"

const products = [
  {
    id: 1,
    name: "Chilli Powder",
    price: 450,
    originalPrice: 500,
    images: ["/red-chilli-powder-jar.png", "/placeholder.svg", "/placeholder.svg"],
    category: "Powder Spices",
    rating: 4.8,
    reviews: 124,
    description:
      "Premium quality red chilli powder with perfect heat and flavor. Made from carefully selected red chillies, sun-dried and ground to perfection. This authentic Sri Lankan chilli powder adds the perfect amount of heat and vibrant color to your dishes.",
    inStock: true,
    weight: "250g",
    ingredients: ["Red Chillies"],
    nutritionalInfo: {
      calories: "282 per 100g",
      protein: "12g",
      carbs: "54g",
      fat: "17g",
    },
    benefits: ["Rich in Vitamin C", "Boosts metabolism", "Anti-inflammatory properties", "Supports heart health"],
  },
  {
    id: 2,
    name: "Masala Powder",
    price: 380,
    originalPrice: 420,
    images: ["/curry-masala-powder.png", "/placeholder.svg", "/placeholder.svg"],
    category: "Powder Spices",
    rating: 4.9,
    reviews: 89,
    description:
      "Traditional Sri Lankan curry masala blend with authentic spices. A perfect blend of aromatic spices that brings the authentic taste of Sri Lankan cuisine to your kitchen.",
    inStock: true,
    weight: "200g",
    ingredients: ["Coriander", "Cumin", "Fennel", "Cinnamon", "Cardamom", "Cloves"],
    nutritionalInfo: {
      calories: "265 per 100g",
      protein: "11g",
      carbs: "33g",
      fat: "15g",
    },
    benefits: ["Aids digestion", "Rich in antioxidants", "Anti-bacterial properties", "Supports immune system"],
  },
  // Add more products as needed
]

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find((p) => p.id === Number.parseInt(params.id))

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <ProductDetails product={product} />
      </main>
      <Footer />
    </div>
  )
}
