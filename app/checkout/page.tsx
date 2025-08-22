import { CheckoutPage } from "@/components/checkout-page"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function Checkout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <CheckoutPage />
      </main>
      <Footer />
    </div>
  )
}
