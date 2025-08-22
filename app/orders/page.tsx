import { OrderHistoryPage } from "@/components/order-history-page"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function OrderHistory() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <OrderHistoryPage />
      </main>
      <Footer />
    </div>
  )
}
